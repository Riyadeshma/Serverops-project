
pipeline {
    agent any

    environment {
        DOCKER_IMAGE = 'riyaa0312/serverops:latest'
    }

    stages {
        stage('Checkout') {
            steps {
                echo 'Source code checked out from GitHub'
            }
        }

        stage('Build Docker Image') {
            steps {
                sh 'docker build -t serverops:latest -f docker/Dockerfile .'
                sh 'docker tag serverops:latest $DOCKER_IMAGE'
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
                        echo "$DOCKER_TOKEN" | docker login -u "$DOCKER_USER" --password-stdin
                        docker push "$DOCKER_IMAGE"
                        docker logout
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
