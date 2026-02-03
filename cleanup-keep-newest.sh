#!/bin/bash
# Script to keep the newest instance and terminate all others

echo "=========================================="
echo "Keep Newest Instance - Terminate Others"
echo "=========================================="
echo ""

REGION="ap-south-1"

# Get all instances sorted by launch time (newest first)
echo "Fetching instances sorted by launch time..."
INSTANCES=$(aws ec2 describe-instances \
  --region ${REGION} \
  --query 'Reservations[*].Instances[*].[InstanceId,LaunchTime,State.Name,Tags[?Key==`Name`].Value|[0]]' \
  --output text | sort -k2 -r)

if [ -z "$INSTANCES" ]; then
  echo "No instances found."
  exit 0
fi

# Read into array
mapfile -t INSTANCE_ARRAY <<< "$INSTANCES"

echo "Found ${#INSTANCE_ARRAY[@]} instances:"
echo ""
COUNTER=1
for instance in "${INSTANCE_ARRAY[@]}"; do
  echo "${COUNTER}. $instance"
  COUNTER=$((COUNTER + 1))
done

# Extract the newest instance ID (first one after sorting)
NEWEST_ID=$(echo "${INSTANCE_ARRAY[0]}" | awk '{print $1}')
NEWEST_TIME=$(echo "${INSTANCE_ARRAY[0]}" | awk '{print $2}')

echo ""
echo "=========================================="
echo "NEWEST Instance (will be KEPT):"
echo "  Instance ID: $NEWEST_ID"
echo "  Launch Time: $NEWEST_TIME"
echo "=========================================="
echo ""

# Collect all other instance IDs
TERMINATE_LIST=()
for instance in "${INSTANCE_ARRAY[@]}"; do
  ID=$(echo "$instance" | awk '{print $1}')
  if [ "$ID" != "$NEWEST_ID" ]; then
    TERMINATE_LIST+=("$ID")
  fi
done

if [ ${#TERMINATE_LIST[@]} -eq 0 ]; then
  echo "Only one instance exists. Nothing to terminate."
  exit 0
fi

echo "Instances to be TERMINATED (${#TERMINATE_LIST[@]} total):"
for instance in "${INSTANCE_ARRAY[@]:1}"; do
  ID=$(echo "$instance" | awk '{print $1}')
  TIME=$(echo "$instance" | awk '{print $2}')
  echo "  ✗ $ID (launched: $TIME)"
done

echo ""
read -p "Proceed with terminating ${#TERMINATE_LIST[@]} older instances? Type 'yes' to confirm: " confirm

if [ "$confirm" = "yes" ]; then
  echo ""
  echo "Terminating instances..."
  aws ec2 terminate-instances --region ${REGION} --instance-ids "${TERMINATE_LIST[@]}"
  
  echo ""
  echo "✓ Termination complete!"
  echo "✓ Kept newest instance: $NEWEST_ID"
  echo "✓ Terminated: ${#TERMINATE_LIST[@]} older instances"
  echo ""
  echo "Verify after 2-3 minutes:"
  echo "  ./identify-instances.sh"
else
  echo "Cancelled."
fi
