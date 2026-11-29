
pipeline {
    agent any

    environment {
        DOCKER_IMAGE = 'riyaa0312/serverops:latest'
    }

    stages {
        stage('Checkout') {
            steps {
                git branch: 'main',
                    url: 'https://github.com/Riyadeshma/Serverops-project.git'
            }
        }

        stage('Build Docker Image') {
            steps {
                sh 'sudo docker build -t serverops:latest -f docker/Dockerfile .'
                sh 'sudo docker tag serverops:latest $DOCKER_IMAGE'
            }
        }

        stage('Push to Docker Hub') {
            steps {
                withCredentials([usernamePassword(
                    credentialsId: 'dockerhub-creds',
                    usernameVariable: 'DOCKER_USER',
                    passwordVariable: 'DOCKER_TOKEN'
                )]) {
                    sh '''
                        echo "$DOCKER_TOKEN" | sudo docker login -u "$DOCKER_USER" --password-stdin
                        sudo docker push "$DOCKER_IMAGE"
                        sudo docker logout
                    '''
                }
            }
        }
    }

    post {
        success {
            echo 'ServerOps CI/CD pipeline completed successfully!'
        }
        failure {
            echo 'ServerOps pipeline failed. Check the build logs.'
        }
    }
}
