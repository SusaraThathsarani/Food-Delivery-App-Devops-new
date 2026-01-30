# Default VPC and Subnet data sources
data "aws_vpc" "default" {
  default = true
}

data "aws_subnet" "default" {
  vpc_id            = data.aws_vpc.default.id
  availability_zone = "${var.region}a"
  default_for_az    = true
}

# Security Group
resource "aws_security_group" "food_delivery_sg" {
  name_prefix = "food-delivery-sg-"
  description = "Security group for Food Delivery App"
  vpc_id      = data.aws_vpc.default.id

  # SSH access
  ingress {
    from_port   = 22
    to_port     = 22
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
    description = "SSH"
  }

  # HTTP access
  ingress {
    from_port   = 80
    to_port     = 80
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
    description = "HTTP"
  }

  # HTTPS access
  ingress {
    from_port   = 443
    to_port     = 443
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
    description = "HTTPS"
  }

  # Backend API
  ingress {
    from_port   = 4000
    to_port     = 4000
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
    description = "Backend API"
  }

  # Frontend
  ingress {
    from_port   = 3000
    to_port     = 3000
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
    description = "Frontend"
  }

  # Admin Panel
  ingress {
    from_port   = 3001
    to_port     = 3001
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
    description = "Admin Panel"
  }

  # Outbound traffic
  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
    description = "All outbound traffic"
  }

  tags = {
    Name = "FoodDeliveryAppSG"
  }
}

# EC2 Instance
resource "aws_instance" "web" {
  ami                    = var.ami_id
  instance_type          = var.instance_type
  # key_name             = var.key_name  # Commented out - key doesn't exist in AWS
  subnet_id              = data.aws_subnet.default.id
  vpc_security_group_ids = [aws_security_group.food_delivery_sg.id]

  # Ensure we have a public IP
  associate_public_ip_address = true

  # Root volume
  root_block_device {
    volume_size = 20
    volume_type = "gp3"
  }

  # User Data script to deploy the app
  user_data = base64encode(<<-EOF
              #!/bin/bash
              set -e
              
              # Update system
              apt-get update
              apt-get upgrade -y
              
              # Install Docker
              apt-get install -y ca-certificates curl gnupg lsb-release
              curl -fsSL https://download.docker.com/linux/ubuntu/gpg | gpg --dearmor -o /usr/share/keyrings/docker-archive-keyring.gpg
              echo "deb [arch=amd64 signed-by=/usr/share/keyrings/docker-archive-keyring.gpg] https://download.docker.com/linux/ubuntu $(lsb_release -cs) stable" | tee /etc/apt/sources.list.d/docker.list > /dev/null
              apt-get update
              apt-get install -y docker-ce docker-ce-cli containerd.io docker-compose-plugin git
              
              # Start Docker
              systemctl start docker
              systemctl enable docker
              usermod -aG docker ubuntu
              
              # Clone and deploy
              cd /home/ubuntu
              sudo -u ubuntu git clone https://github.com/SusaraThathsarani/Food-Delivery-App-Devops-new.git food-delivery-app
              cd food-delivery-app
              docker compose up -d
              
              # Log completion
              echo "Deployment completed at $(date)" >> /var/log/deployment.log
              EOF
  )

  tags = {
    Name = "FoodDeliveryAppInstance"
  }
}
