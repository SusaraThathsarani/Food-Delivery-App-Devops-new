#!/bin/bash
# Script to identify and manage EC2 instances

echo "=========================================="
echo "EC2 Instance Identification & Cleanup Tool"
echo "=========================================="
echo ""

REGION="ap-south-1"

# Get all instances with details
echo "Fetching all EC2 instances in ${REGION}..."
echo ""

# Get instances in JSON format for processing
INSTANCES=$(aws ec2 describe-instances \
  --region ${REGION} \
  --query 'Reservations[*].Instances[*].[InstanceId,InstanceType,State.Name,LaunchTime,Tags[?Key==`Name`].Value|[0],PublicIpAddress]' \
  --output json)

# Display in table format
echo "=== Current EC2 Instances ==="
aws ec2 describe-instances \
  --region ${REGION} \
  --query 'Reservations[*].Instances[*].[InstanceId,InstanceType,State.Name,LaunchTime,Tags[?Key==`Name`].Value|[0],PublicIpAddress]' \
  --output table

echo ""
echo "=========================================="
echo "How to identify the CORRECT instance:"
echo "=========================================="
echo "1. Check Launch Time - The most recent one is likely your active instance"
echo "2. Check Name Tag - Should be 'food-delivery-app' or similar"
echo "3. Check State - Should be 'running'"
echo "4. Check Public IP - Match with your Terraform output (if you have one)"
echo ""

# Check Terraform state for managed instance
if [ -f "./terraform/terraform.tfstate" ]; then
  echo "Checking Terraform state..."
  MANAGED_INSTANCE=$(grep -o '"id": "i-[a-z0-9]*"' ./terraform/terraform.tfstate | head -1 | cut -d'"' -f4)
  if [ ! -z "$MANAGED_INSTANCE" ]; then
    echo "✓ Terraform-managed instance found: $MANAGED_INSTANCE"
    echo "  This is your REQUIRED instance - DO NOT terminate it!"
  else
    echo "⚠ No active Terraform-managed instance found in state"
  fi
fi

echo ""
echo "=========================================="
echo "Next Steps:"
echo "=========================================="
echo "Option 1 - Manually terminate unwanted instances:"
echo "  aws ec2 terminate-instances --region ${REGION} --instance-ids i-xxxxxxxxx"
echo ""
echo "Option 2 - Terminate all EXCEPT one (interactive):"
echo "  Run: ./cleanup-interactive.sh"
echo ""
echo "Option 3 - Keep newest, terminate all others:"
echo "  Run: ./cleanup-keep-newest.sh"
echo ""
