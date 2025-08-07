const { SESClient, SendEmailCommand } = require('@aws-sdk/client-ses');

const sesClient = new SESClient({ region: 'us-east-1' });

exports.hello = async (event) => {
    console.log('Starting email send process...');
    try {
        console.log('Attempting to send email via SES...');
        
        const command = new SendEmailCommand({
            Source: 'success@simulator.amazonses.com',
            Destination: {
                ToAddresses: ['success@simulator.amazonses.com'],
            },
            Message: {
                Subject: {
                    Data: 'Test Email',
                },
                Body: {
                    Text: {
                        Data: 'This is a test email sent from AWS SES using Serverless Framework.',
                    },
                },
            },
        });
        
        const response = await sesClient.send(command);
        
        console.log('Email sent successfully:', response);
        return {
            statusCode: 200,
            body: JSON.stringify({
                message: "Email sent successfully!",
                messageId: response.MessageId
            })
        };
    } catch (error) {
        console.error('Error sending email:', error);
        return {
            statusCode: 500,
            body: JSON.stringify({
                message: "Failed to send email",
                error: error.message
            })
        };
    }
};

