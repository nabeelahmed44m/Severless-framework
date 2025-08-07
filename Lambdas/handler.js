const { S3Client, ListObjectsV2Command, GetObjectCommand } = require('@aws-sdk/client-s3');

const s3Client = new S3Client({ region: 'us-east-1' });
const BUCKET_NAME = process.env.BUCKET_NAME;
const dynamodbTableName = process.env.USER_TABLE;

exports.hello = async (event) => {
  try {
    console.log("BUCket_NAME:", BUCKET_NAME);
    console.log("dynamodbTableName:", dynamodbTableName);
    // List objects in bucket
    const listCommand = new ListObjectsV2Command({
      Bucket: BUCKET_NAME,
      MaxKeys: 1
    });
    
    const listResponse = await s3Client.send(listCommand);
    
    if (!listResponse.Contents || listResponse.Contents.length === 0) {
      return {
        statusCode: 200,
        body: JSON.stringify({
          message: "No files found in bucket"
        })
      };
    }
    
    // Get first file content
    const firstFile = listResponse.Contents[0];
    const getCommand = new GetObjectCommand({
      Bucket: BUCKET_NAME,
      Key: firstFile.Key
    });
    
    const getResponse = await s3Client.send(getCommand);
    const fileContent = await getResponse.Body.transformToString();
    
    return {
      statusCode: 200,
      body: JSON.stringify({
        fileName: firstFile.Key,
        fileSize: firstFile.Size,
        content: fileContent,
        bucketUrl: `https://${BUCKET_NAME}.s3.us-east-1.amazonaws.com/${firstFile.Key}`
      })
    };
    
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({
        error: error.message
      })
    };
  }
};
