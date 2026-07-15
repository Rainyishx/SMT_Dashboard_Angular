pipeline {
    agent none
    options {
        disableConcurrentBuilds(abortPrevious: true)
        skipStagesAfterUnstable()
        buildDiscarder(logRotator(numToKeepStr:'10'))
    }

    environment {
        // Factories.
        SIMTECH = 'true'
        MICROFACTORY = 'false'
        ARTC = 'false'

        // Application.
        PROJECT_NAME = 'dsvc2-4'
        SERVICE_NAME = 'webapp-angular'
        LANGUAGE = 'angular' // angular, dotnet, nodejs, go, python
        K8S_MANIFESTS_URL_WITHOUT_HTTPS = 'tools.modelfactory.sg/bitbucket/scm/d24/kubernetes-manifest.git'

        // Image.
        IMAGE_BUILD_TAG_PREFIX = "harbor.modelfactory.sg/$PROJECT_NAME/$SERVICE_NAME"

        // Credentials.
        USER_CREDENTIALS_ID = 'bitbucket-tp-pyaepa'
        SONAR_LOGIN_HASH = 'sqp_8511bea20d211f854a597176a00f7dbcfead5802'

        // For Angular.
        BASEHREF = '/dsvc/2-4/webapp/'

        // DAST ZAP.
        // for backend api, give path to .json file eg http://dev-simtech.modelfactory.sg/<SERVICE_NAME>/swagger/v1/swagger.json
        ZAP_TARGET_URL = ''
    }
    stages {
        stage('CONTINUOUS INTEGRATION') {
            agent { label 'build' }
            when {
                beforeAgent true
                expression {
                    return !(env.BRANCH_NAME == "main" || env.BRANCH_NAME == "dev")
                }
            }
            stages {
                stage('[SAST] SonarQube') {
                    when {
                        not {
                            environment(name: 'LANGUAGE', value: 'dotnet')
                        }
                    }
                    steps {
                        withSonarQubeEnv('SonarQube') {
                            sh '''
                            sudo sonar-scanner \
                            -Dsonar.projectKey=${PROJECT_NAME}-${SERVICE_NAME} \
                            -Dsonar.projectName=${PROJECT_NAME}-${SERVICE_NAME} \
                            -Dsonar.host.url="https://tools.modelfactory.sg/sonar/" \
                            -Dsonar.login=${SONAR_LOGIN_HASH} 
                            '''
                        }
                    }
                    post {
                        always {
                            sh 'sudo rm -rf .sonarqube'
                        }
                    }
                }

                stage('[SAST] SonarQube - DOTNET') {
                    when {
                        environment(name: 'LANGUAGE', value: 'dotnet')
                    }
                    steps {
                        withSonarQubeEnv('SonarQube') {
                            sh '''
                            sudo dotnet sonarscanner begin /k:"${SERVICE_NAME}" \
                            /d:sonar.host.url="http://tools.modelfactory.sg/sonar/" \
                            /d:sonar.login="${SONAR_LOGIN_HASH}"
                            sudo dotnet build
                            sudo dotnet sonarscanner end /d:sonar.login="${SONAR_LOGIN_HASH}"
                            '''
                        }
                    }
                    post {
                        always {
                            sh 'sudo rm -rf .sonarqube'
                        }
                    }
                }

                stage('[SAST] Quality Gate') {
                    steps {
                        timeout(time: 1, unit: 'HOURS') {
                            // Parameter indicates whether to set pipeline to UNSTABLE if Quality Gate fails
                            // true = set pipeline to UNSTABLE, false = don't
                            waitForQualityGate abortPipeline: false
                        }
                    }
                }

                stage('[Image] Build') {
                    steps {
                        // Customize the build arguments as necessary.
                        sh 'docker build -t $IMAGE_BUILD_TAG_PREFIX:t$BUILD_NUMBER --build-arg BASEHREF=$BASEHREF .'
                    }
                }

                stage('[Image Scan] TRIVY') {
                    steps{
                        sh 'sudo mkdir -p /opt/trivy-scan/trivy-reports/$PROJECT_NAME-$SERVICE_NAME/'
                        sh 'sudo bash /opt/trivy-scan/trivy-scan2.sh $IMAGE_BUILD_TAG_PREFIX:t$BUILD_NUMBER $PROJECT_NAME $SERVICE_NAME $BUILD_NUMBER'
                        sh 'sudo cp /opt/trivy-scan/trivy-reports/$PROJECT_NAME-$SERVICE_NAME/trivy-report-$BUILD_NUMBER.html ./trivy-report.html'
                        withCredentials([usernamePassword(credentialsId: "$USER_CREDENTIALS_ID", passwordVariable: 'PASSWORD', usernameVariable: 'USERNAME')]) {
                            sh 'sudo curl -v -u $USERNAME:$PASSWORD --upload-file /opt/trivy-scan/trivy-reports/$PROJECT_NAME-$SERVICE_NAME/trivy-report-$BUILD_NUMBER.html https://tools.modelfactory.sg/nexus/repository/$PROJECT_NAME/$SERVICE_NAME/trivy-report-$BUILD_NUMBER.html'
                        }
                    }       
                    post {
                    // Clean & Publish HTML after build
                        always {
                            publishHTML(target: [
                                allowMissing: true,
                                alwaysLinkToLastBuild: true,
                                keepAll: true,
                                reportDir: '',
                                reportFiles: 'trivy-report.html',
                                reportName: 'Trivy Vulnerability Report',
                                reportTitles: 'Trivy Vulnerability Report'
                            ])
                        }
                    }
                }
            }
        }
        
        stage('[CONTINUOUS DEPLOYMENT] Development') {
            agent { label 'build'}
            when {
                beforeAgent true
                branch 'dev'
            }
            stages {
                stage('[Image] Build & Push') {
                    steps{
                        sh 'docker build -t $IMAGE_BUILD_TAG_PREFIX:d$BUILD_NUMBER --build-arg BASEHREF=$BASEHREF .'
                        withCredentials([usernamePassword(credentialsId: "$USER_CREDENTIALS_ID", passwordVariable: 'PASSWORD', usernameVariable: 'USERNAME')]) {
                            sh 'docker login harbor.modelfactory.sg -u $USERNAME -p $PASSWORD'
                        }
                        sh 'docker push $IMAGE_BUILD_TAG_PREFIX:d$BUILD_NUMBER'
                    }
                    post {
                        always {
                            sh 'docker rmi $IMAGE_BUILD_TAG_PREFIX:d$BUILD_NUMBER'
                            sh 'docker logout harbor.modelfactory.sg'
                        }
                    }
                }

                stage('[ArgoCD] Update Kubernetes Manifest') {
                    steps{
                        withCredentials([usernamePassword(credentialsId: "jenkins-sa", passwordVariable: 'BITBUCKET_PASSWORD', usernameVariable: 'BITBUCKET_USERNAME')]) {
                            git branch: 'main', credentialsId: "$USER_CREDENTIALS_ID", url: "https://$K8S_MANIFESTS_URL_WITHOUT_HTTPS"
                            script {
                                if (env.SIMTECH == 'true') {
                                    sh 'sed -i "s|$IMAGE_BUILD_TAG_PREFIX.*|$IMAGE_BUILD_TAG_PREFIX:d$BUILD_NUMBER |" $SERVICE_NAME/simtech-dev.yaml'
                                }
                                if (env.MICROFACTORY == 'true') {
                                    sh 'sed -i "s|$IMAGE_BUILD_TAG_PREFIX.*|$IMAGE_BUILD_TAG_PREFIX:d$BUILD_NUMBER|" $SERVICE_NAME/microfactory-dev.yaml'
                                }
                                if (env.ARTC == 'true') {
                                    sh 'sed -i "s|$IMAGE_BUILD_TAG_PREFIX.*|$IMAGE_BUILD_TAG_PREFIX:d$BUILD_NUMBER|" $SERVICE_NAME/artc-dev.yaml'
                                }
                                env.ENCODED_PASSWORD=URLEncoder.encode("$BITBUCKET_PASSWORD", "UTF-8")
                            }
                            sh 'git add .'
                            sh' git commit -m "[Development]Updating $SERVICE_NAME image build tag to $BUILD_NUMBER | Jenkins Pipeline for $BUILD_TAG"'
                            sh 'git push -u "https://$BITBUCKET_USERNAME:$ENCODED_PASSWORD@$K8S_MANIFESTS_URL_WITHOUT_HTTPS"'
                        }
                    }
                }

                stage('[DAST] Run OWASP ZAP Analysis - WebApp') {
                    when {
                        allOf {
                            expression {
                                return env.ZAP_TARGET_URL
                            };
                            environment(name: 'LANGUAGE', value: 'angular')
                        }
                    }
                    steps {
                        sh '''
                        mkdir -p zap
                        sudo docker run --user root --name owasp-$SERVICE_NAME-$BUILD_NUMBER \
                        -v $WORKSPACE/zap:/zap/wrk/:rw \
                        -t softwaresecurityproject/zap-stable \
                        zap-baseline.py -t $ZAP_TARGET_URL \
                        -g gen.conf \
                        -r zap-report.html \
                        -I
                        '''
                    }
                    post {
                        always {    
                            sh '''
                            docker rm owasp-$SERVICE_NAME-$BUILD_NUMBER
                            '''
                        }
                        success {
                            withCredentials([usernamePassword(credentialsId: "$USER_CREDENTIALS_ID", passwordVariable: 'PASSWORD', usernameVariable: 'USERNAME')]) {
                                sh 'sudo curl -v -u $USERNAME:$PASSWORD --upload-file $WORKSPACE/zap/zap-report.html https://tools.modelfactory.sg/nexus/repository/$PROJECT_NAME/$SERVICE_NAME/zap-report-$BUILD_NUMBER.html'
                            }
                            publishHTML([
                                allowMissing: false,
                                alwaysLinkToLastBuild: false,
                                keepAll: true,
                                reportDir: '',
                                reportFiles: 'zap-report.html',
                                reportName: 'OWASP HTML Report',
                                useWrapperFileDirectly: true,
                            ]) 
                            sh 'sudo rm $WORKSPACE/zap/zap-report.html'
                        }
                    }            
                }

                stage('[DAST] Run OWASP ZAP Analysis - API') {
                    when {
                        allOf {
                            expression {
                                return env.ZAP_TARGET_URL
                            };
                            not {
                                environment(name: 'LANGUAGE', value: 'angular')
                            }
                        }
                    }
                    steps {
                        sh '''
                        mkdir -p zap
                        sudo docker run --user root --name owasp-$SERVICE_NAME-$BUILD_NUMBER \
                        -v $WORKSPACE/zap:/zap/wrk/:rw \
                        -t softwaresecurityproject/zap-stable \
                        zap-api-scan.py -t $ZAP_TARGET_URL \
                        -f openapi \
                        -g backend.conf \
                        -r zap-report.html \
                        -I
                        '''
                    }
                    post {
                        always {
                            sh 'docker rm owasp-$SERVICE_NAME-$BUILD_NUMBER'
                        }
                        success {
                            withCredentials([usernamePassword(credentialsId: "$USER_CREDENTIALS_ID", passwordVariable: 'PASSWORD', usernameVariable: 'USERNAME')]) {
                                sh 'sudo curl -v -u $USERNAME:$PASSWORD --upload-file $WORKSPACE/zap/zap-report.html https://tools.modelfactory.sg/nexus/repository/$PROJECT_NAME/$SERVICE_NAME/zap-report-$BUILD_NUMBER.html'
                            }
                            publishHTML([
                                allowMissing: false,
                                alwaysLinkToLastBuild: false,
                                keepAll: true,
                                reportDir: '',
                                reportFiles: 'zap-report.html',
                                reportName: 'OWASP HTML Report',
                                useWrapperFileDirectly: true,
                            ]) 
                            sh 'sudo rm $WORKSPACE/zap/zap-report.html'
                        }
                    }            
                }
            }
            post {
                failure {
                    cleanWs(
                        cleanWhenNotBuilt: false,
                        deleteDirs: true,
                        notFailBuild: true
                    )
                }
            }
        }

        stage('[CONTINUOUS DEPLOYMENT] Production') {
            agent { label 'build' }
            when {
                beforeAgent true
                branch "main"
            }
            stages {
                stage('[Image] Build & Push') {
                    steps{
                        sh 'docker build -t $IMAGE_BUILD_TAG_PREFIX:p$BUILD_NUMBER --build-arg BASEHREF=$BASEHREF .'
                        withCredentials([usernamePassword(credentialsId: "$USER_CREDENTIALS_ID", passwordVariable: 'PASSWORD', usernameVariable: 'USERNAME')]) {
                            sh 'docker login harbor.modelfactory.sg -u $USERNAME -p $PASSWORD'
                        }
                        sh 'docker push $IMAGE_BUILD_TAG_PREFIX:p$BUILD_NUMBER'
                    }
                    post {
                        always {
                            sh 'docker rmi $IMAGE_BUILD_TAG_PREFIX:p$BUILD_NUMBER'
                            sh 'docker logout harbor.modelfactory.sg'
                        }
                    }
                }

                stage('[ArgoCD] Update Kubernetes Manifest') {
                    steps{
                        withCredentials([usernamePassword(credentialsId: "jenkins-sa", passwordVariable: 'BITBUCKET_PASSWORD', usernameVariable: 'BITBUCKET_USERNAME')]) {
                            git branch: "main", credentialsId: "$USER_CREDENTIALS_ID", url: "https://$K8S_MANIFESTS_URL_WITHOUT_HTTPS"
                            script {
                                if (env.SIMTECH == 'true') {
                                    sh 'sed -i "s|$IMAGE_BUILD_TAG_PREFIX.*|$IMAGE_BUILD_TAG_PREFIX:p$BUILD_NUMBER |" $SERVICE_NAME/simtech-prod.yaml'
                                }
                                if (env.MICROFACTORY == 'true') {
                                    sh 'sed -i "s|$IMAGE_BUILD_TAG_PREFIX.*|$IMAGE_BUILD_TAG_PREFIX:p$BUILD_NUMBER|" $SERVICE_NAME/microfactory-prod.yaml'
                                }
                                if (env.ARTC == 'true') {
                                    sh 'sed -i "s|$IMAGE_BUILD_TAG_PREFIX.*|$IMAGE_BUILD_TAG_PREFIX:p$BUILD_NUMBER|" $SERVICE_NAME/artc-prod.yaml'
                                }
                                env.ENCODED_PASSWORD=URLEncoder.encode("$BITBUCKET_PASSWORD", "UTF-8")
                            }
                            sh 'git add .'
                            sh 'git commit -m "[Production] Updating $SERVICE_NAME image build tag to $BUILD_NUMBER | Jenkins Pipeline for $BUILD_TAG"'
                            sh 'git push -u https://$BITBUCKET_USERNAME:$ENCODED_PASSWORD@$K8S_MANIFESTS_URL_WITHOUT_HTTPS'
                        }
                    }
                }
            }
            post {
                // Clean after build
                failure {
                    cleanWs(
                        cleanWhenNotBuilt: false,
                        deleteDirs: true,
                        notFailBuild: true
                    )
                }
            }
        }
    }
}