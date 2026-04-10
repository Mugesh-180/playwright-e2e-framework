# Playwright MCP Server

A simple Model Context Protocol (MCP) server for managing and running Playwright tests remotely.

## Setup

### 1. Start the MCP Server

```powershell
node mcp-server.js
```

You should see:
```
✅ MCP Server running on http://localhost:3000

📋 Available Endpoints:
  GET  http://localhost:3000/list-tests
  GET  http://localhost:3000/run-test?name=clientApp
  GET  http://localhost:3000/run-all-tests
  GET  http://localhost:3000/test-results
```

### 2. Test the Server (in another terminal)

**List all tests:**
```powershell
curl http://localhost:3000/list-tests
```

**Run a specific test:**
```powershell
curl "http://localhost:3000/run-test?name=clientApp"
```

**Run all tests:**
```powershell
curl http://localhost:3000/run-all-tests
```

**Get test results:**
```powershell
curl http://localhost:3000/test-results
```

## API Endpoints

| Method | Endpoint | Description | Example |
|--------|----------|-------------|---------|
| GET | `/` | Server info | `http://localhost:3000/` |
| GET | `/list-tests` | List all available tests | `http://localhost:3000/list-tests` |
| GET | `/run-test?name=X` | Run a specific test | `http://localhost:3000/run-test?name=clientApp` |
| GET | `/run-all-tests` | Run all tests | `http://localhost:3000/run-all-tests` |
| GET | `/test-results` | Get test report info | `http://localhost:3000/test-results` |

## Features

✅ List all Playwright tests
✅ Run specific tests
✅ Run all tests
✅ View test results
✅ JSON responses
✅ CORS enabled
✅ Error handling

## Usage Examples

### Using PowerShell

```powershell
# In terminal 1: Start the server
node mcp-server.js

# In terminal 2: Send requests
curl http://localhost:3000/list-tests
curl "http://localhost:3000/run-test?name=clientApp"
```

### Using Postman

1. Open Postman
2. Create a new GET request
3. URL: `http://localhost:3000/run-test?name=clientApp`
4. Send

### Using PowerShell Invoke-WebRequest

```powershell
$response = Invoke-WebRequest -Uri "http://localhost:3000/list-tests"
$response.Content | ConvertFrom-Json
```

## Stop the Server

Press `Ctrl+C` in the terminal running the server.

## Next Steps

- Integrate with VS Code extensions
- Connect to external tools
- Add authentication
- Expand test management features
