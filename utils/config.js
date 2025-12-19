
// utils/config.js
module.exports = {
    baseURL: 'https://community.cloud.automationanywhere.digital',
    username: '...',  // Replace with your actual username
    password: '...',               // Replace with your actual password
    
    timeouts: {
        default: 10000,
        navigation: 30000,
        longOperation: 60000
    },
    
    testBotName: 'Test Message Box Bot',
    testBotDescription: 'Automated test for message box functionality',
    testFormName: 'Test Form with Upload',

    testFilePath: './testData/sample-upload.txt',
    
    apiEndpoints: {
        login: '/v1/authentication',
        learningInstance: '/v2/iqbot/learning-instances'
    }
};