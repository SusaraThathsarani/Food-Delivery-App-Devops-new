#!/bin/bash
# Terminate old Food Delivery App instances to free up vCPUs

echo "=== Terminating old EC2 instances ==="
echo ""

# List of instance IDs to terminate (all 8 instances)
INSTANCES=(
  "i-012a1409b3dc4de2e"
  "i-09fa2f8e5fbb50386"
  "i-0734ab6e3dd33bc4f"
  "i-0ac4c998ebd57a8d7"
  "i-05e1fe2ad1fd52d71"
  "i-0ea5560a855c0a043"
  "i-06ecea2dd8571a0e7"
  "i-02094dbe1dc160e3b"
)

echo "About to terminate ${#INSTANCES[@]} instances:"
for instance in "${INSTANCES[@]}"; do
  echo "  - $instance"
done
echo ""

read -p "Are you sure you want to terminate ALL these instances? (yes/no): " confirm

if [ "$confirm" = "yes" ]; then
  echo ""
  echo "Terminating instances..."
  aws ec2 terminate-instances --region ap-south-1 --instance-ids "${INSTANCES[@]}"
  
  echo ""
  echo "✓ Termination initiated for all instances"
  echo "✓ This will free up 16 vCPUs"
  echo ""
  echo "Wait 2-3 minutes, then check status:"
  echo "  ./cleanup-instances.sh"
  echo ""
  echo "Once instances are terminated, re-run your Jenkins pipeline!"
else
  echo "Termination cancelled."
fi
