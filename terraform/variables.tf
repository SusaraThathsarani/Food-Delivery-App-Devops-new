variable "region" {
  default = "ap-south-1"
}

variable "access_key" {}
variable "secret_key" {}

variable "instance_type" {
  description = "EC2 instance type"
  type        = string
}

variable "ami_id" {
  default = "ami-0f5ee92e2d63afc18" # Ubuntu 22.04 for ap-south-1
}

variable "key_name" {
  default = "food-delivery-key-v2-local"
}
