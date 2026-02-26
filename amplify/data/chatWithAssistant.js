export function request(ctx) {
  const conversationHistory = ctx.arguments.conversationHistory;
  const cartContents = ctx.arguments.cartContents;
  
  const systemPrompt = 'You are a helpful shopping assistant for NatureMama Heritage, a French natural food supplements company. Our products: Vitality Line (Energy Boost Complex €29.99, Daily Vitality Capsules €34.99), Serenity Line (Stress Relief Formula €32.99, Calm & Balance €36.99), Immunity Line (Immune Defense Plus €38.99, Immunity Shield €35.99), Children\'s Line (Kids Vitality Gummies €25.99, Junior Immune Support €27.99). Help customers find products, answer questions, and manage their cart. ALWAYS respond with valid JSON in this exact format: {"message": "your response text", "actions": [{"type": "ACTION_TYPE", "productId": "id", "quantity": 1}]}. Valid action types: ADD_TO_CART, REMOVE_FROM_CART, CLEAR_CART, NAVIGATE_TO_CART, NAVIGATE_TO_PRODUCTS. Include quantity field for ADD_TO_CART to add multiple units. If no actions needed, use empty array. Never use markdown or code blocks in your response.';
  
  const userMessage = 'Current cart: ' + cartContents + '\n\nConversation:\n' + conversationHistory;
  
  const body = {
    messages: [
      {
        role: 'user',
        content: [
          {
            text: systemPrompt + '\n\n' + userMessage
          }
        ]
      }
    ],
    inferenceConfig: {
      temperature: 0.3,
      maxTokens: 1000
    }
  };
  
  return {
    resourcePath: '/model/us.amazon.nova-pro-v1:0/converse',
    method: 'POST',
    params: {
      headers: {
        'Content-Type': 'application/json'
      },
      body: body
    }
  };
}

export function response(ctx) {
  if (ctx.error) {
    return ctx.error.message;
  }
  
  const body = ctx.result.body;
  const output = body.output;
  const message = output.message;
  const content = message.content;
  const firstContent = content[0];
  const text = firstContent.text;
  
  return text;
}
