#!/bin/bash
# Interactive script to keep one instance and terminate others

echo "=========================================="
echo "Interactive Instance Cleanup"
echo "=========================================="
echo ""

REGION="ap-south-1"

# Get all running and stopped instances
INSTANCE_IDS=($(aws ec2 describe-instances \
  --region ${REGION} \
  --query 'Reservations[*].Instances[*].InstanceId' \
  --output text))

if [ ${#INSTANCE_IDS[@]} -eq 0 ]; then
  echo "No instances found in ${REGION}"
  exit 0
fi

echo "Found ${#INSTANCE_IDS[@]} instances"
echo ""

# Display instances with numbers
echo "=== Your EC2 Instances ==="
COUNTER=1
declare -A INSTANCE_MAP

aws ec2 describe-instances \
  --region ${REGION} \
  --instance-ids "${INSTANCE_IDS[@]}" \
  --output table \
  --query 'Reservations[*].Instances[*].[InstanceId,InstanceType,State.Name,LaunchTime,Tags[?Key==`Name`].Value|[0],PublicIpAddress]'

echo ""
echo "Instance List:"
for instance_id in "${INSTANCE_IDS[@]}"; do
  # Get details for each instance
  DETAILS=$(aws ec2 describe-instances \
    --region ${REGION} \
    --instance-ids ${instance_id} \
    --query 'Reservations[0].Instances[0].[InstanceId,State.Name,LaunchTime,Tags[?Key==`Name`].Value|[0]]' \
    --output text)
  
  echo "${COUNTER}. ${DETAILS}"
  INSTANCE_MAP[$COUNTER]=$instance_id
  COUNTER=$((COUNTER + 1))
done

echo ""
echo "=========================================="
read -p "Enter the NUMBER of the instance you want to KEEP (1-${#INSTANCE_IDS[@]}): " keep_num

if [ -z "${INSTANCE_MAP[$keep_num]}" ]; then
  echo "Invalid selection. Exiting."
  exit 1
fi

KEEP_INSTANCE="${INSTANCE_MAP[$keep_num]}"
echo ""
echo "You chose to KEEP: $KEEP_INSTANCE"
echo ""

# Build list of instances to terminate
TERMINATE_LIST=()
for instance_id in "${INSTANCE_IDS[@]}"; do
  if [ "$instance_id" != "$KEEP_INSTANCE" ]; then
    TERMINATE_LIST+=("$instance_id")
  fi
done

if [ ${#TERMINATE_LIST[@]} -eq 0 ]; then
  echo "No instances to terminate."
  exit 0
fi

echo "Instances to be TERMINATED:"
for instance_id in "${TERMINATE_LIST[@]}"; do
  echo "  ✗ $instance_id"
done

echo ""
read -p "Terminate ${#TERMINATE_LIST[@]} instances? Type 'yes' to confirm: " confirm

if [ "$confirm" = "yes" ]; then
  echo ""
  echo "Terminating instances..."
  aws ec2 terminate-instances --region ${REGION} --instance-ids "${TERMINATE_LIST[@]}"
  
  echo ""
  echo "✓ Termination initiated!"
  echo "✓ Kept instance: $KEEP_INSTANCE"
  echo "✓ Terminated: ${#TERMINATE_LIST[@]} instances"
  echo ""
  echo "Wait 2-3 minutes, then verify:"
  echo "  ./identify-instances.sh"
else
  echo "Cancelled."
fi
