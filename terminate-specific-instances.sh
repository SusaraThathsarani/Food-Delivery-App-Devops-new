#!/bin/bash

# Script to terminate specific EC2 instances
# IMPORTANT: This will terminate instances - use with caution!

REGION="ap-south-1"

echo "======================================"
echo "EC2 Instance Termination Tool"
echo "======================================"
echo ""
echo "Available instances:"
echo ""

# Instance IDs from screenshot
INSTANCES=(
    "i-0279154f9dc985288"
    "i-08c05a6ecd7d7a4e4"
    "i-04a5a917add2d7b41"
    "i-0b0bc510016417fbf"
    "i-0bb1e66dcebc0d380"
    "i-07701ff3956564a4c"
)

# Show all instances with details
for i in "${!INSTANCES[@]}"; do
    instance_id="${INSTANCES[$i]}"
    details=$(aws ec2 describe-instances \
        --region $REGION \
        --instance-ids $instance_id \
        --query 'Reservations[0].Instances[0].[LaunchTime,PublicIpAddress,State.Name]' \
        --output text 2>/dev/null)
    
    if [ -n "$details" ]; then
        launch_time=$(echo "$details" | awk '{print $1, $2}')
        public_ip=$(echo "$details" | awk '{print $3}')
        state=$(echo "$details" | awk '{print $4}')
        
        printf "%d) %s\n" $((i+1)) "$instance_id"
        printf "   Launch Time: %s | Public IP: %s | State: %s\n" "$launch_time" "$public_ip" "$state"
        echo ""
    fi
done

echo "======================================"
echo ""
read -p "Enter the instance ID you want to KEEP (to protect it): " keep_instance

# Validate input
if [[ ! " ${INSTANCES[@]} " =~ " ${keep_instance} " ]]; then
    echo "Error: Invalid instance ID"
    exit 1
fi

echo ""
echo "You chose to KEEP: $keep_instance"
echo ""
echo "The following instances will be TERMINATED:"
echo ""

to_terminate=()
for instance_id in "${INSTANCES[@]}"; do
    if [ "$instance_id" != "$keep_instance" ]; then
        echo "  - $instance_id"
        to_terminate+=("$instance_id")
    fi
done

echo ""
echo "======================================"
echo "⚠️  WARNING: This action cannot be undone!"
echo "======================================"
echo ""
read -p "Are you sure you want to terminate ${#to_terminate[@]} instances? (yes/no): " confirm

if [ "$confirm" != "yes" ]; then
    echo "Termination cancelled."
    exit 0
fi

echo ""
echo "Terminating instances..."
echo ""

for instance_id in "${to_terminate[@]}"; do
    echo "Terminating $instance_id..."
    aws ec2 terminate-instances \
        --region $REGION \
        --instance-ids $instance_id
    
    if [ $? -eq 0 ]; then
        echo "  ✓ Termination initiated for $instance_id"
    else
        echo "  ✗ Failed to terminate $instance_id"
    fi
done

echo ""
echo "======================================"
echo "Termination Summary"
echo "======================================"
echo ""
echo "Kept instance: $keep_instance"
echo "Terminated: ${#to_terminate[@]} instances"
echo ""
echo "You can verify the terminations in the AWS Console or run:"
echo "  aws ec2 describe-instances --region $REGION --instance-ids ${to_terminate[@]} --query 'Reservations[].Instances[].State.Name'"
echo ""
