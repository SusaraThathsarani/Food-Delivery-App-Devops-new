#!/bin/bash
# Script to list and help clean up EC2 instances

echo "=== Listing all EC2 instances in ap-south-1 ==="
aws ec2 describe-instances \
  --region ap-south-1 \
  --query 'Reservations[*].Instances[*].[InstanceId,InstanceType,State.Name,Tags[?Key==`Name`].Value|[0]]' \
  --output table

echo ""
echo "To terminate an instance, run:"
echo "aws ec2 terminate-instances --region ap-south-1 --instance-ids i-xxxxxxxxx"
