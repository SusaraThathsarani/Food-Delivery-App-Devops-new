pipeline {
  agent any

  environment {
    AWS_ACCESS_KEY_ID     = credentials('aws_access_key_id')
    AWS_SECRET_ACCESS_KEY = credentials('aws_secret_access_key')
    DOCKERHUB_CREDENTIALS = credentials('dockerhub-creds')
    TF_PLUGIN_CACHE_DIR   = "${WORKSPACE}/.terraform.d/plugin-cache"
  }

  stages {
    stage('Cleanup Workspace') {
      steps {
        cleanWs()
      }
    }

    stage('Checkout') {
      steps {
        checkout scm
      }
    }

    stage('Build & Push Backend') {
      steps {
        withCredentials([usernamePassword(credentialsId: 'dockerhub-creds', usernameVariable: 'DOCKER_USER', passwordVariable: 'DOCKER_PASS')]) {
          sh '''
            # Pull previous image to warm cache, then build using --cache-from
            docker pull susara1234/mybackend:latest || true
            docker build --cache-from susara1234/mybackend:latest -t susara1234/mybackend ./backend
            
            # Retry login with timeout handling
            MAX_RETRIES=5
            RETRY_COUNT=0
            while [ $RETRY_COUNT -lt $MAX_RETRIES ]; do
              if echo "$DOCKER_PASS" | timeout 30 docker login -u "$DOCKER_USER" --password-stdin; then
                echo "Docker login successful"
                break
              fi
              RETRY_COUNT=$((RETRY_COUNT + 1))
              if [ $RETRY_COUNT -lt $MAX_RETRIES ]; then
                WAIT_TIME=$((1 << RETRY_COUNT))
                echo "Login failed. Retrying in ${WAIT_TIME} seconds... (Attempt $((RETRY_COUNT + 1))/$MAX_RETRIES)"
                sleep $WAIT_TIME
              fi
            done
            
            if [ $RETRY_COUNT -eq $MAX_RETRIES ]; then
              echo "Failed to login after $MAX_RETRIES attempts"
              exit 1
            fi
            
            # Retry logic for push with exponential backoff
            RETRY_COUNT=0
            while [ $RETRY_COUNT -lt $MAX_RETRIES ]; do
              if docker push susara1234/mybackend; then
                break
              fi
              RETRY_COUNT=$((RETRY_COUNT + 1))
              if [ $RETRY_COUNT -lt $MAX_RETRIES ]; then
                WAIT_TIME=$((1 << RETRY_COUNT))
                echo "Push failed. Retrying in ${WAIT_TIME} seconds... (Attempt $((RETRY_COUNT + 1))/$MAX_RETRIES)"
                sleep $WAIT_TIME
              fi
            done
            
            if [ $RETRY_COUNT -eq $MAX_RETRIES ]; then
              echo "Failed to push backend image after $MAX_RETRIES attempts"
              exit 1
            fi
          '''
        }
      }
    }

    stage('Build & Push Frontend') {
      steps {
        withCredentials([usernamePassword(credentialsId: 'dockerhub-creds', usernameVariable: 'DOCKER_USER', passwordVariable: 'DOCKER_PASS')]) {
          sh '''
            docker pull susara1234/myfrontend:latest || true
            docker build --cache-from susara1234/myfrontend:latest -t susara1234/myfrontend ./frontend
            
            # Retry login with timeout handling
            MAX_RETRIES=5
            RETRY_COUNT=0
            while [ $RETRY_COUNT -lt $MAX_RETRIES ]; do
              if echo "$DOCKER_PASS" | timeout 30 docker login -u "$DOCKER_USER" --password-stdin; then
                echo "Docker login successful"
                break
              fi
              RETRY_COUNT=$((RETRY_COUNT + 1))
              if [ $RETRY_COUNT -lt $MAX_RETRIES ]; then
                WAIT_TIME=$((1 << RETRY_COUNT))
                echo "Login failed. Retrying in ${WAIT_TIME} seconds... (Attempt $((RETRY_COUNT + 1))/$MAX_RETRIES)"
                sleep $WAIT_TIME
              fi
            done
            
            if [ $RETRY_COUNT -eq $MAX_RETRIES ]; then
              echo "Failed to login after $MAX_RETRIES attempts"
              exit 1
            fi
            
            # Retry logic for push with exponential backoff
            RETRY_COUNT=0
            while [ $RETRY_COUNT -lt $MAX_RETRIES ]; do
              if docker push susara1234/myfrontend; then
                break
              fi
              RETRY_COUNT=$((RETRY_COUNT + 1))
              if [ $RETRY_COUNT -lt $MAX_RETRIES ]; then
                WAIT_TIME=$((1 << RETRY_COUNT))
                echo "Push failed. Retrying in ${WAIT_TIME} seconds... (Attempt $((RETRY_COUNT + 1))/$MAX_RETRIES)"
                sleep $WAIT_TIME
              fi
            done
            
            if [ $RETRY_COUNT -eq $MAX_RETRIES ]; then
              echo "Failed to push frontend image after $MAX_RETRIES attempts"
              exit 1
            fi
          '''
        }
      }
    }

    stage('Build & Push Admin') {
      steps {
        withCredentials([usernamePassword(credentialsId: 'dockerhub-creds', usernameVariable: 'DOCKER_USER', passwordVariable: 'DOCKER_PASS')]) {
          sh '''
            docker pull susara1234/myadmin:latest || true
            docker build --cache-from susara1234/myadmin:latest -t susara1234/myadmin ./admin
            
            # Retry login with timeout handling
            MAX_RETRIES=5
            RETRY_COUNT=0
            while [ $RETRY_COUNT -lt $MAX_RETRIES ]; do
              if echo "$DOCKER_PASS" | timeout 30 docker login -u "$DOCKER_USER" --password-stdin; then
                echo "Docker login successful"
                break
              fi
              RETRY_COUNT=$((RETRY_COUNT + 1))
              if [ $RETRY_COUNT -lt $MAX_RETRIES ]; then
                WAIT_TIME=$((1 << RETRY_COUNT))
                echo "Login failed. Retrying in ${WAIT_TIME} seconds... (Attempt $((RETRY_COUNT + 1))/$MAX_RETRIES)"
                sleep $WAIT_TIME
              fi
            done
            
            if [ $RETRY_COUNT -eq $MAX_RETRIES ]; then
              echo "Failed to login after $MAX_RETRIES attempts"
              exit 1
            fi
            
            # Retry logic for push with exponential backoff
            RETRY_COUNT=0
            while [ $RETRY_COUNT -lt $MAX_RETRIES ]; do
              if docker push susara1234/myadmin; then
                break
              fi
              RETRY_COUNT=$((RETRY_COUNT + 1))
              if [ $RETRY_COUNT -lt $MAX_RETRIES ]; then
                WAIT_TIME=$((1 << RETRY_COUNT))
                echo "Push failed. Retrying in ${WAIT_TIME} seconds... (Attempt $((RETRY_COUNT + 1))/$MAX_RETRIES)"
                sleep $WAIT_TIME
              fi
            done
            
            if [ $RETRY_COUNT -eq $MAX_RETRIES ]; then
              echo "Failed to push admin image after $MAX_RETRIES attempts"
              exit 1
            fi
          '''
        }
      }
    }

    stage('Terraform Apply') {
      steps {
        sh '''
          mkdir -p ${TF_PLUGIN_CACHE_DIR}
          cd terraform
          terraform init
          terraform apply -auto-approve \
            -var="access_key=$AWS_ACCESS_KEY_ID" \
            -var="secret_key=$AWS_SECRET_ACCESS_KEY" \
            -var="instance_type=t3.micro"

          PUBLIC_IP=$(terraform output -raw public_ip)
          
          # Set key permissions if it exists
          if [ -f "./food-delivery-key-v3.pem" ]; then
            chmod 600 ./food-delivery-key-v3.pem
            KEY_FILE_PATH="../terraform/food-delivery-key-v3.pem"
          else
            echo "Warning: Private key file not found. Using default EC2 key pair."
            KEY_FILE_PATH="$HOME/.ssh/id_rsa"
          fi
          
          cat > ../ansible/inventory.ini <<EOF
[web]
${PUBLIC_IP} ansible_user=ubuntu ansible_ssh_private_key_file=${KEY_FILE_PATH}
EOF
        '''
      }
    }

    stage('Wait for SSH') {
      steps {
        sh '''
          cd terraform
          PUBLIC_IP=$(terraform output -raw public_ip)
          
          echo "Waiting for SSH to be ready on ${PUBLIC_IP}..."
          MAX_ATTEMPTS=30
          ATTEMPT=0
          
          while [ $ATTEMPT -lt $MAX_ATTEMPTS ]; do
            if nc -z -w5 ${PUBLIC_IP} 22 2>/dev/null; then
              echo "SSH is ready!"
              sleep 10  # Give it a few more seconds to fully initialize
              exit 0
            fi
            ATTEMPT=$((ATTEMPT + 1))
            echo "Attempt ${ATTEMPT}/${MAX_ATTEMPTS}: SSH not ready yet, waiting 10 seconds..."
            sleep 10
          done
          
          echo "SSH did not become ready in time"
          exit 1
        '''
      }
    }

    stage('Ansible Deploy') {
      steps {
        withCredentials([sshUserPrivateKey(credentialsId: 'github-deploy-key', keyFileVariable: 'GITHUB_DEPLOY_KEY_FILE')]) {
          sh '''
            cd ansible
            
            # Check if SSH key for EC2 exists (from inventory)
            KEY_FILE_PATH=$(awk -F'ansible_ssh_private_key_file=' 'NF>1{print $2}' inventory.ini | tr -d '\r' | head -n1)
            if [ -z "$KEY_FILE_PATH" ] || [ ! -f "$KEY_FILE_PATH" ]; then
              echo "=========================================="
              echo "SSH Key Not Found - Ansible Deploy Skipped"
              echo "=========================================="
              echo ""
              echo "To complete the deployment with Ansible:"
              echo "1. Add SSH private key to Jenkins at: ~/.ssh/id_rsa"
              echo "2. Or configure Jenkins credentials with the EC2 key pair"
              echo "3. Then re-run the pipeline"
              echo ""
              echo "The EC2 instance has been successfully created:"
              echo "- Instance ID: $(cd ../terraform && terraform output -raw instance_id)"
              echo "- Public IP: $(cd ../terraform && terraform output -raw public_ip)"
              echo "- Public DNS: $(cd ../terraform && terraform output -raw public_dns)"
              echo ""
              echo "You can manually SSH to the instance and deploy using:"
              echo "ssh -i <your-key.pem> ubuntu@$(cd ../terraform && terraform output -raw public_ip)"
              exit 0
            fi
            
            # Run Ansible deployment (pass GitHub deploy key)
            GITHUB_DEPLOY_KEY_B64=$(base64 -w 0 "$GITHUB_DEPLOY_KEY_FILE")
            # Use the injected private key file for SSH and add extra SSH args to improve reliability
            ANSIBLE_HOST_KEY_CHECKING=False \
              ansible-playbook -i inventory.ini deploy.yml \
                --ssh-extra-args "-o StrictHostKeyChecking=no -o ConnectTimeout=30" \
                --extra-vars "github_deploy_key=${GITHUB_DEPLOY_KEY_B64}"
          '''
        }
      }
    }
  }

  post {
    success {
      echo 'All Docker images updated and pushed successfully!'
    }
    failure {
      echo 'Pipeline failed. Check logs for errors.'
    }
  }
}
