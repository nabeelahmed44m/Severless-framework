const { SNSClient, PublishCommand } = require('@aws-sdk/client-sns');

const snsClient = new SNSClient({ region: 'us-east-1' });

exports.hello = async (event) => {
    console.log('Starting SMS send process...');
    const phoneNumber = process.env.PHONE_NUMBER || '+923150574960';
    
    try {
        console.log('Attempting to send SMS via SNS to:', phoneNumber);
        
        const command = new PublishCommand({
            PhoneNumber: phoneNumber,
            Message: 'Hello from Lambda! This is a test SMS sent using AWS SNS.',
            MessageAttributes: {
                'AWS.SNS.SMS.SenderID': {
                    DataType: 'String',
                    StringValue: 'Lambda'
                },
                'AWS.SNS.SMS.SMSType': {
                    DataType: 'String',
                    StringValue: 'Transactional'
                }
            }
        });
        
        const response = await snsClient.send(command);
        
        console.log('SMS sent successfully:', response);
        return {
            statusCode: 200,
            body: JSON.stringify({
                message: "SMS sent successfully!",
                messageId: response.MessageId,
                phoneNumber: phoneNumber
            })
        };
    } catch (error) {
        console.error('Error sending SMS:', error);
        return {
            statusCode: 500,
            body: JSON.stringify({
                message: "Failed to send SMS",
                error: error.message,
                code: error.Code || 'Unknown'
            })
        };
    }
};