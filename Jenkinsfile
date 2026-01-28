pipeline {
  agent any

  environment {
    AWS_ACCESS_KEY_ID     = credentials('aws_access_key_id')
    AWS_SECRET_ACCESS_KEY = credentials('aws_secret_access_key')
    DOCKERHUB_CREDENTIALS = credentials('dockerhub-creds')
  }

  stages {
    stage('Checkout') {
      steps {
        checkout scm
      }
    }

    stage('Build & Push Backend') {
      steps {
        withCredentials([usernamePassword(credentialsId: 'dockerhub-creds', usernameVariable: 'DOCKER_USER', passwordVariable: 'DOCKER_PASS')]) {
          sh '''
            docker build -t susara1234/mybackend ./backend
            echo "$DOCKER_PASS" | docker login -u "$DOCKER_USER" --password-stdin
            docker push susara1234/mybackend
          '''
        }
      }
    }

    stage('Build & Push Frontend') {
      steps {
        withCredentials([usernamePassword(credentialsId: 'dockerhub-creds', usernameVariable: 'DOCKER_USER', passwordVariable: 'DOCKER_PASS')]) {
          sh '''
            docker build -t susara1234/myfrontend ./frontend
            echo "$DOCKER_PASS" | docker login -u "$DOCKER_USER" --password-stdin
            docker push susara1234/myfrontend
          '''
        }
      }
    }

    stage('Build & Push Admin') {
      steps {
        withCredentials([usernamePassword(credentialsId: 'dockerhub-creds', usernameVariable: 'DOCKER_USER', passwordVariable: 'DOCKER_PASS')]) {
          sh '''
            docker build -t susara1234/myadmin ./admin
            echo "$DOCKER_PASS" | docker login -u "$DOCKER_USER" --password-stdin
            docker push susara1234/myadmin
          '''
        }
      }
    }

    stage('Terraform Apply') {
      steps {
        sh '''
          cd terraform
          terraform init
          terraform apply -auto-approve \
            -var="access_key=$AWS_ACCESS_KEY_ID" \
            -var="secret_key=$AWS_SECRET_ACCESS_KEY"
        '''
      }
    }

    stage('Ansible Deploy') {
      steps {
        sh '''
          cd ansible
          ansible-playbook -i inventory.ini deploy.yml
        '''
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
