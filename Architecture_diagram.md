# 🏗️ NatureMama Heritage - Architecture Diagram

## System Architecture Overview

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                                                                             │
│                          🌐 CUSTOMER BROWSER                                │
│                                                                             │
│  ┌──────────────────────────────────────────────────────────────────────┐  │
│  │                                                                      │  │
│  │  React Application (naturemama-heritage)                            │  │
│  │  • Home Page                                                        │  │
│  │  • Products Page                                                    │  │
│  │  • Shopping Cart                                                    │  │
│  │  • Checkout Form                                                    │  │
│  │  • AI Chatbot Interface                                             │  │
│  │                                                                      │  │
│  └──────────────────────────────────────────────────────────────────────┘  │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
                                    │
                                    │ HTTPS
                                    ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                                                                             │
│                        ☁️  AWS CLOUD (us-east-1)                            │
│                                                                             │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │                                                                     │   │
│  │  📦 AWS AMPLIFY HOSTING                                             │   │
│  │  • Hosts React application                                         │   │
│  │  • Provides HTTPS/SSL                                               │   │
│  │  • CDN distribution                                                 │   │
│  │  • Continuous deployment from Git                                   │   │
│  │                                                                     │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                             │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │                                                                     │   │
│  │  🔌 AWS AMPLIFY GEN 2 BACKEND                                       │   │
│  │  • AppSync GraphQL API                                              │   │
│  │  • API Key Authentication (365-day expiry)                          │   │
│  │  • Custom query: chatWithAssistant                                  │   │
│  │  • Bedrock HTTP data source                                         │   │
│  │                                                                     │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                          │                                                  │
│                          │ GraphQL                                          │
│                          ▼                                                  │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │                                                                     │   │
│  │  🤖 AMAZON BEDROCK                                                  │   │
│  │  • Amazon Nova Pro Model                                            │   │
│  │  • Converse API                                                     │   │
│  │  • Temperature: 0.3                                                 │   │
│  │  • Returns structured JSON responses                                │   │
│  │  • Product recommendations                                          │   │
│  │  • Cart management actions                                          │   │
│  │                                                                     │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                             │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │                                                                     │   │
│  │  🚪 API GATEWAY (REST API)                                          │   │
│  │  • Endpoint: /order                                                 │   │
│  │  • Methods: POST, OPTIONS                                           │   │
│  │  • CORS enabled                                                     │   │
│  │  • Stage: prod                                                      │   │
│  │                                                                     │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                          │                                                  │
│                          │ HTTP POST                                        │
│                          ▼                                                  │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │                                                                     │   │
│  │  ⚡ AWS LAMBDA FUNCTION                                             │   │
│  │  Name: NatureMamaOrderProcessor                                     │   │
│  │  Runtime: Node.js 20.x                                              │   │
│  │  Timeout: 30 seconds                                                │   │
│  │                                                                     │   │
│  │  Responsibilities:                                                  │   │
│  │  1. Validate order data                                             │   │
│  │  2. Generate unique order ID                                        │   │
│  │  3. Save order to DynamoDB                                          │   │
│  │  4. Send confirmation email via SES                                 │   │
│  │  5. Return success/error response                                   │   │
│  │                                                                     │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                    │                           │                            │
│                    │                           │                            │
│         ┌──────────▼──────────┐     ┌──────────▼──────────┐                │
│         │                     │     │                     │                │
│         │  💾 DYNAMODB        │     │  📧 AMAZON SES      │                │
│         │                     │     │                     │                │
│         │  Table:             │     │  • Verified sender  │                │
│         │  NatureMamaOrders   │     │  • HTML emails      │                │
│         │                     │     │  • Order            │                │
│         │  Key: orderId       │     │    confirmations    │                │
│         │  Index: createdAt   │     │  • Branded design   │                │
│         │                     │     │                     │                │
│         │  Stores:            │     └─────────────────────┘                │
│         │  • Order details    │                │                            │
│         │  • Customer info    │                │                            │
│         │  • Cart items       │                │ Email                      │
│         │  • Total amount     │                ▼                            │
│         │  • Timestamps       │     ┌─────────────────────┐                │
│         │                     │     │                     │                │
│         └─────────────────────┘     │  📬 CUSTOMER EMAIL  │                │
│                                     │                     │                │
│                                     │  Order confirmation │                │
│                                     │  with details       │                │
│                                     │                     │                │
│                                     └─────────────────────┘                │
│                                                                             │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │                                                                     │   │
│  │  🔐 IAM ROLES & PERMISSIONS                                         │   │
│  │                                                                     │   │
│  │  • BedrockDataSourceRole                                            │   │
│  │    - bedrock:InvokeModel                                            │   │
│  │                                                                     │   │
│  │  • OrderProcessingLambdaRole                                        │   │
│  │    - dynamodb:PutItem, GetItem, Query, Scan                         │   │
│  │    - ses:SendEmail, SendRawEmail                                    │   │
│  │    - logs:CreateLogGroup, CreateLogStream, PutLogEvents             │   │
│  │                                                                     │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## 📊 Data Flow Diagrams

### Flow 1: Customer Places Order

```
┌──────────┐
│ Customer │
└────┬─────┘
     │
     │ 1. Fills checkout form
     │    (name, email, address, phone)
     ▼
┌─────────────┐
│   React     │
│   Frontend  │
└─────┬───────┘
      │
      │ 2. POST /order
      │    {customerInfo, cartItems, totalAmount}
      ▼
┌──────────────┐
│ API Gateway  │
└──────┬───────┘
       │
       │ 3. Invokes Lambda
       ▼
┌────────────────┐
│ Lambda         │
│ Function       │
│                │
│ 4. Generates   │
│    order ID    │
│                │
│ 5. Saves to    │──────────┐
│    DynamoDB    │          │
│                │          ▼
│ 6. Sends email │    ┌──────────┐
│    via SES     │───▶│ DynamoDB │
│                │    └──────────┘
│ 7. Returns     │
│    response    │          │
└────────┬───────┘          │
         │                  ▼
         │            ┌──────────┐
         │            │   SES    │
         │            └─────┬────┘
         │                  │
         │                  │ Email
         ▼                  ▼
    ┌─────────┐      ┌──────────┐
    │ Success │      │ Customer │
    │ Message │      │  Inbox   │
    └─────────┘      └──────────┘
```

### Flow 2: AI Chatbot Interaction

```
┌──────────┐
│ Customer │
└────┬─────┘
     │
     │ 1. Types message in chatbot
     │    "I need something for stress"
     ▼
┌─────────────┐
│   React     │
│  ChatBot    │
└─────┬───────┘
      │
      │ 2. GraphQL query: chatWithAssistant
      │    {conversationHistory, cartContents}
      ▼
┌──────────────┐
│   AppSync    │
│   GraphQL    │
└──────┬───────┘
       │
       │ 3. HTTP POST to Bedrock
       │    via custom resolver
       ▼
┌────────────────┐
│ Amazon Bedrock │
│  Nova Pro      │
│                │
│ 4. Processes   │
│    conversation│
│                │
│ 5. Returns     │
│    JSON:       │
│    {           │
│      message,  │
│      actions   │
│    }           │
└────────┬───────┘
         │
         │ 6. Response
         ▼
    ┌─────────────┐
    │   React     │
    │  ChatBot    │
    │             │
    │ 7. Displays │
    │    message  │
    │             │
    │ 8. Executes │
    │    actions  │
    │    (add to  │
    │    cart,    │
    │    navigate)│
    └─────────────┘
```

---

## 🔧 Component Details

### Frontend (React Application)

**Technology Stack:**
- React 19.2.4
- React Router DOM 7.13.1
- Framer Motion 12.34.3
- AWS Amplify SDK 6.16.2

**Key Components:**
- `App.js` - Main application with cart state management
- `Navbar.js` - Navigation with cart count
- `Products.js` - Product catalog with add to cart
- `Cart.js` - Shopping cart with quantity management
- `Checkout.js` - Order form with validation
- `ChatBot.js` - AI assistant interface

**Environment Variables:**
- `REACT_APP_AWS_REGION` - AWS region (us-east-1)
- `REACT_APP_API_URL` - API Gateway endpoint
- `REACT_APP_SENDER_EMAIL` - SES verified email

---

### Backend (AWS Services)

#### 1. AWS Amplify Gen 2
- **Purpose**: Backend infrastructure for AI chatbot
- **Components**:
  - AppSync GraphQL API
  - Bedrock HTTP data source
  - Custom JavaScript resolver
- **Authentication**: API Key (365-day expiry)

#### 2. API Gateway
- **Type**: REST API
- **Endpoint**: `/order`
- **Methods**: POST (order submission), OPTIONS (CORS)
- **Integration**: Lambda proxy integration
- **CORS**: Enabled for all origins

#### 3. Lambda Function
- **Name**: NatureMamaOrderProcessor
- **Runtime**: Node.js 20.x
- **Memory**: 128 MB (default)
- **Timeout**: 30 seconds
- **Triggers**: API Gateway
- **Dependencies**:
  - @aws-sdk/client-dynamodb
  - @aws-sdk/client-ses
  - @aws-sdk/util-dynamodb

#### 4. DynamoDB Table
- **Name**: NatureMamaOrders
- **Billing**: Pay-per-request (on-demand)
- **Primary Key**: orderId (String)
- **Global Secondary Index**: CreatedAtIndex
  - Key: createdAt (String)
  - Projection: ALL
- **Attributes**:
  - orderId (String)
  - createdAt (ISO timestamp)
  - customerInfo (Map)
  - cartItems (List)
  - totalAmount (Number)
  - status (String)
  - currency (String)

#### 5. Amazon SES
- **Purpose**: Send order confirmation emails
- **Email Format**: HTML with branded design
- **Sender**: Verified email address
- **Recipients**: Customer email from order
- **Features**:
  - Responsive email design
  - Order summary table
  - Shipping information
  - Company branding

#### 6. Amazon Bedrock
- **Model**: Amazon Nova Pro (us.amazon.nova-pro-v1:0)
- **API**: Converse API
- **Temperature**: 0.3 (for consistent JSON output)
- **Max Tokens**: 1000
- **Response Format**: Structured JSON
  ```json
  {
    "message": "text response",
    "actions": [
      {
        "type": "ADD_TO_CART",
        "productId": "1",
        "quantity": 2
      }
    ]
  }
  ```

---

## 🔒 Security Architecture

### Authentication & Authorization

1. **Frontend to Amplify**: API Key authentication
2. **Frontend to API Gateway**: Public endpoint (no auth)
3. **API Gateway to Lambda**: IAM role-based
4. **Lambda to DynamoDB**: IAM role with least privilege
5. **Lambda to SES**: IAM role with send email permissions
6. **AppSync to Bedrock**: IAM role with InvokeModel permission

### IAM Roles

**BedrockDataSourceRole:**
```yaml
Permissions:
  - bedrock:InvokeModel
Resources:
  - arn:aws:bedrock:*:ACCOUNT:inference-profile/us.amazon.nova-pro-v1:0
```

**OrderProcessingLambdaRole:**
```yaml
Permissions:
  - dynamodb:PutItem
  - dynamodb:GetItem
  - dynamodb:Query
  - dynamodb:Scan
  - ses:SendEmail
  - ses:SendRawEmail
  - logs:CreateLogGroup
  - logs:CreateLogStream
  - logs:PutLogEvents
Resources:
  - DynamoDB: NatureMamaOrders table and indexes
  - SES: All resources (*)
  - CloudWatch: All log groups
```

### Data Protection

- **In Transit**: HTTPS/TLS 1.2+ for all communications
- **At Rest**: DynamoDB encryption enabled by default
- **Email**: SES uses TLS for email delivery
- **API Keys**: Stored in Amplify backend, not in frontend code

---

## 📈 Scalability & Performance

### Auto-Scaling Components

1. **AWS Amplify Hosting**: Automatic CDN scaling
2. **API Gateway**: Automatic scaling (10,000 RPS default)
3. **Lambda**: Concurrent execution scaling (1000 default)
4. **DynamoDB**: On-demand capacity (auto-scales)
5. **Bedrock**: Managed service (auto-scales)

### Performance Optimizations

- **CDN**: Amplify uses CloudFront for global distribution
- **Caching**: Browser caching for static assets
- **Lazy Loading**: React components load on demand
- **Image Optimization**: Unsplash CDN for product images
- **API Response**: Lambda returns immediately after queuing email

---

## 💰 Cost Breakdown

### Monthly Cost Estimate (Low Traffic)

| Service | Usage | Cost |
|---------|-------|------|
| Amplify Hosting | 5 GB data transfer | $0.75 |
| API Gateway | 10,000 requests | $0.04 |
| Lambda | 10,000 invocations | $0.00 (free tier) |
| DynamoDB | 1,000 writes | $0.00 (free tier) |
| SES | 100 emails | $0.01 |
| Bedrock Nova Pro | 100 conversations | $2.00 |
| **Total** | | **~$2.80/month** |

### Monthly Cost Estimate (Medium Traffic)

| Service | Usage | Cost |
|---------|-------|------|
| Amplify Hosting | 50 GB data transfer | $7.50 |
| API Gateway | 100,000 requests | $0.35 |
| Lambda | 100,000 invocations | $0.20 |
| DynamoDB | 10,000 writes | $1.25 |
| SES | 1,000 emails | $0.10 |
| Bedrock Nova Pro | 1,000 conversations | $20.00 |
| **Total** | | **~$29.40/month** |

---

## 🔍 Monitoring & Logging

### CloudWatch Logs

1. **Lambda Function Logs**: `/aws/lambda/NatureMamaOrderProcessor`
   - Order processing events
   - DynamoDB operations
   - SES email sending
   - Error traces

2. **API Gateway Logs**: Execution logs and access logs
   - Request/response details
   - Latency metrics
   - Error rates

3. **Amplify Logs**: Build and deployment logs

### Metrics to Monitor

- API Gateway: Request count, latency, 4xx/5xx errors
- Lambda: Invocations, duration, errors, throttles
- DynamoDB: Read/write capacity, throttled requests
- SES: Sent emails, bounces, complaints
- Bedrock: Model invocations, latency, errors

---

## 🚨 Disaster Recovery

### Backup Strategy

1. **DynamoDB**: Enable point-in-time recovery (PITR)
2. **Code**: Version control with Git
3. **Configuration**: CloudFormation template in repository
4. **Amplify**: Automatic backups of backend configuration

### Recovery Procedures

1. **Lost Orders**: Restore DynamoDB from PITR
2. **API Failure**: Redeploy CloudFormation stack
3. **Frontend Issues**: Rollback Amplify deployment
4. **Email Failures**: Check SES sending limits and reputation

---

**This architecture provides a scalable, secure, and cost-effective e-commerce solution! 🌿**
