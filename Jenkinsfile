pipeline {
    agent {
        docker {
            image 'mcr.microsoft.com/playwright:v1.63.0-noble'
            args '--ipc=host'
        }
    }
    stages {
        stage('Check environment') {
            steps {
                sh 'node --version'
                sh 'ls /ms-playwright'
            }
        }
    }
}