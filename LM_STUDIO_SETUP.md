# LM Studio Integration Setup

This guide will help you set up LM Studio to work with your Heal OS application.

## Prerequisites

- LM Studio installed on your system
- A compatible language model downloaded in LM Studio
- Node.js and npm/yarn for running the React application

## Step 1: Install LM Studio

1. Download LM Studio from [lmstudio.ai](https://lmstudio.ai)
2. Install the application on your system
3. Launch LM Studio

## Step 2: Download a Model

1. In LM Studio, go to the "Discover" tab
2. Search for and download a model (recommended models):
   - **Llama 3.2 3B** (fast, good for basic tasks)
   - **Llama 3.1 8B** (balanced performance and quality)
   - **Mistral 7B** (excellent for general use)
   - **Phi-3 Mini** (lightweight, good for quick responses)

3. Wait for the model to download completely

## Step 3: Load the Model

1. Go to the "Chat" tab in LM Studio
2. Click on "Select a model to load"
3. Choose your downloaded model
4. Wait for the model to load (you'll see "Model loaded" status)

## Step 4: Start the Local Server

1. Go to the "Local Server" tab in LM Studio
2. Configure server settings (optional):
   - **Port**: 1234 (default, matches the app configuration)
   - **Cross-Origin**: Enable if needed
   - **API Key**: Not required for local usage
3. Click "Start Server"
4. You should see "Server running on http://localhost:1234"

## Step 5: Test the Integration

1. Start your React application:
   ```bash
   npm run dev
   # or
   yarn dev
   ```

2. Navigate to the Settings page in your app
3. Check the AI Assistant Settings section
4. You should see "Connected" status if everything is working

## Step 6: Use AI Features

Once connected, you can use AI features in:

- **Brain Coach**: Chat with AI for cognitive optimization advice
- **Dashboard**: View AI-generated health insights
- **Settings**: Configure AI connection and models

## Troubleshooting

### Connection Issues

**Problem**: "LM Studio Not Connected" error
**Solutions**:
1. Ensure LM Studio server is running on port 1234
2. Check if a model is loaded in LM Studio
3. Verify the server URL in Settings (should be `http://localhost:1234`)
4. Try refreshing the connection in Settings

**Problem**: Slow responses
**Solutions**:
1. Use a smaller model (3B-7B parameters)
2. Enable GPU acceleration in LM Studio
3. Reduce max tokens in the chat settings
4. Close other resource-intensive applications

**Problem**: "No response from model" error
**Solutions**:
1. Check if the model is properly loaded in LM Studio
2. Try restarting the LM Studio server
3. Switch to a different model
4. Check LM Studio logs for errors

### Performance Optimization

1. **Model Selection**:
   - For fast responses: Phi-3 Mini, Llama 3.2 3B
   - For quality responses: Llama 3.1 8B, Mistral 7B
   - For balanced use: Llama 3.2 3B

2. **Hardware Requirements**:
   - Minimum: 8GB RAM, CPU-only
   - Recommended: 16GB RAM, dedicated GPU
   - Optimal: 32GB RAM, high-end GPU

3. **LM Studio Settings**:
   - Enable GPU acceleration if available
   - Adjust context length based on your use case
   - Use appropriate quantization (Q4_K_M is a good balance)

## API Endpoints Used

The application uses these LM Studio API endpoints:

- `GET /v1/models` - List available models
- `POST /v1/chat/completions` - Send chat messages
- Streaming support for real-time responses

## Security Notes

- LM Studio runs locally, so your data stays on your machine
- No API keys or external services required
- All AI processing happens offline
- Network requests only go to localhost:1234

## Model Recommendations by Use Case

### Quick Responses (Brain Coach, Insights)
- **Phi-3 Mini 3.8B**: Fast, efficient, good for short responses
- **Llama 3.2 3B**: Balanced speed and quality

### Detailed Analysis (Health Advice)
- **Llama 3.1 8B**: Excellent reasoning and detailed responses
- **Mistral 7B**: Great for analytical tasks

### General Purpose
- **Llama 3.2 3B**: Best overall balance for most users
- **Qwen 2.5 7B**: Alternative with good performance

## Need Help?

1. Check LM Studio documentation: [docs.lmstudio.ai](https://docs.lmstudio.ai)
2. Verify your model is compatible with chat completions
3. Test the API directly using curl or Postman
4. Check browser console for detailed error messages

## Example API Test

You can test the LM Studio API directly:

```bash
curl -X POST http://localhost:1234/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "messages": [
      {"role": "user", "content": "Hello, are you working?"}
    ],
    "temperature": 0.7,
    "max_tokens": 100
  }'
```

If this returns a response, your LM Studio setup is working correctly.