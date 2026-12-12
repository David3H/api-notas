pipeline {
    agent any

    tools {
        nodejs 'node24'
    }

    parameters {
        booleanParam(
            name: 'PUBLIC',
            defaultValue: true,
            description: 'Subir la imagen a DockerHub'
        )
    }

    environment {
        IMAGEN  = 'henrydavid7/api-notas'
        VERSION = "1.0.${env.BUILD_NUMBER}"
    }

    options {
        skipDefaultCheckout()
        timeout(time: 15, unit: 'MINUTES')
    }

    stages {
        stage('Clonar') {
            steps {
                checkout scm
            }
        }

        stage('Test') {
            steps {
                sh 'npm ci'
                sh 'npm test'
            }
            post {
                always {
                    junit allowEmptyResults: true,
                          testResults: 'reports/junit.xml'
                    archiveArtifacts artifacts: 'coverage/lcov-report/**',
                                     allowEmptyArchive: true
                }
            }
        }

        stage('Calidad') {
            steps {
                withSonarQubeEnv('sonarqube') {
                    sh "${tool 'sonar-scanner'}/bin/sonar-scanner"
                }
            }
        }

        stage('Quality Gate') {
            steps {
                timeout(time: 5, unit: 'MINUTES') {
                    waitForQualityGate abortPipeline: true
                }
            }
        }

        stage('Build imagen') {
            steps {
                sh "docker build -t ${IMAGEN}:${VERSION} ."
                sh "docker tag ${IMAGEN}:${VERSION} ${IMAGEN}:latest"
            }
        }

        stage('Seguridad') {
            steps {
                sh """docker run --rm -v /var/run/docker.sock:/var/run/docker.sock \
                    -v trivy-cache:/root/.cache aquasec/trivy:0.76.2 image \
                    --severity CRITICAL --exit-code 1 --ignore-unfixed \
                    ${IMAGEN}:${VERSION}"""
            }
        }

        stage('Publicar') {
            when {
                expression { params.PUBLIC }
            }
            steps {
                withCredentials([usernamePassword(
                    credentialsId: 'dockerhub-cred',
                    usernameVariable: 'USUARIO',
                    passwordVariable: 'TOKEN'
                )]) {
                    sh 'echo "$TOKEN" | docker login -u "$USUARIO" --password-stdin'
                    sh "docker push ${IMAGEN}:${VERSION}"
                    sh "docker push ${IMAGEN}:latest"
                }
            }
        }
    }

    post {
        always {
            sh 'docker logout'
            sh "docker rmi ${IMAGEN}:${VERSION} ${IMAGEN}:latest || true"
        }
        success {
            echo "Correcto: ${IMAGEN}:${VERSION}"
        }
        failure {
            echo 'Pipeline fallido, revisar etapa en rojo'
        }
    }
}