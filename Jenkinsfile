pipeline {
    agent any

    environment {
        // Paths for Node.js and Git
        PATH = "C:\\Program Files\\nodejs;C:\\Program Files\\Git\\cmd;${env.PATH}"
        
        // Securely retrieve credentials using the provided IDs
        SAUCEDEMO_USERNAME = credentials('SAUCEDEMO_USERNAME')
        SAUCEDEMO_PASSWORD = credentials('SAUCEDEMO_PASSWORD')
        CI = 'true'
    }

    parameters {
        choice(name: 'SUITE', choices: ['all', 'smoke', 'regression'], description: 'Choose test suite')
        choice(name: 'BROWSER', choices: ['all', 'chromium', 'firefox', 'webkit'], description: 'Choose browser')
    }

    stages {
        stage('Checkout') {
            steps {
                // Jenkins will use the workspace provided by the agent
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                bat 'npm ci'
            }
        }

        stage('Install Browsers') {
            steps {
                // Windows-specific installation command
                bat 'npx playwright install'
            }
        }

        stage('Run Tests') {
            steps {
                script {
                    def args = ""
                    
                    // Suite Logic
                    if (params.SUITE == 'smoke') {
                        args += "--grep @smoke"
                    } else if (params.SUITE == 'regression') {
                        args += "--grep @regression"
                    }
                    
                    // Browser Logic
                    if (params.BROWSER != 'all') {
                        args += " --project=${params.BROWSER}"
                    }
                    
                    // Execution
                    // The auth setup project is automatically included as a dependency in playwright.config.ts
                    bat "npx playwright test ${args}"
                }
            }
        }
    }

    post {
        always {
            // HTML Publisher configuration
            publishHTML([
                allowMissing: true, // Prevents failure if report folder is not generated
                alwaysLinkToLastBuild: true,
                keepAll: true,
                reportDir: 'playwright-report',
                reportFiles: 'index.html',
                reportName: 'Playwright HTML Report'
            ])
        }
    }
}