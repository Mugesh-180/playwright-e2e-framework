#!/usr/bin/env node

/**
 * Simple MCP Server for Playwright Test Management
 * This server provides tools to manage and run Playwright tests
 */

const http = require('http');
const { spawn } = require('child_process');

const PORT = 3000;

// MCP Server Implementation
class PlaywrightMCPServer {
    constructor(port) {
        this.port = port;
        this.server = http.createServer((req, res) => this.handleRequest(req, res));
    }

    handleRequest(req, res) {
        // Enable CORS
        res.setHeader('Content-Type', 'application/json');
        res.setHeader('Access-Control-Allow-Origin', '*');
        res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');

        if (req.method === 'OPTIONS') {
            res.writeHead(200);
            res.end();
            return;
        }

        // Parse URL
        const url = new URL(req.url, `http://${req.headers.host}`);
        const pathname = url.pathname;

        if (pathname === '/') {
            res.writeHead(200);
            res.end(JSON.stringify({ 
                status: 'MCP Server Running',
                version: '1.0.0',
                endpoints: [
                    '/list-tests',
                    '/run-test?name=testName',
                    '/run-all-tests',
                    '/test-results'
                ]
            }, null, 2));
        } else if (pathname === '/list-tests') {
            this.listTests(res);
        } else if (pathname === '/run-test') {
            const testName = url.searchParams.get('name');
            this.runTest(testName, res);
        } else if (pathname === '/run-all-tests') {
            this.runAllTests(res);
        } else if (pathname === '/test-results') {
            this.getTestResults(res);
        } else {
            res.writeHead(404);
            res.end(JSON.stringify({ error: 'Endpoint not found' }));
        }
    }

    listTests(res) {
        const { execSync } = require('child_process');
        try {
            const output = execSync('npx playwright test --list', { 
                cwd: __dirname,
                encoding: 'utf-8'
            });
            res.writeHead(200);
            res.end(JSON.stringify({ 
                tests: output.split('\n').filter(line => line.includes('›'))
            }, null, 2));
        } catch (error) {
            res.writeHead(500);
            res.end(JSON.stringify({ error: error.message }));
        }
    }

    runTest(testName, res) {
        if (!testName) {
            res.writeHead(400);
            res.end(JSON.stringify({ error: 'Test name is required' }));
            return;
        }

        const { execSync } = require('child_process');
        try {
            const output = execSync(`npx playwright test ${testName}`, { 
                cwd: __dirname,
                encoding: 'utf-8'
            });
            res.writeHead(200);
            res.end(JSON.stringify({ 
                status: 'success',
                message: `Test '${testName}' executed`,
                output: output
            }, null, 2));
        } catch (error) {
            res.writeHead(500);
            res.end(JSON.stringify({ 
                status: 'error',
                error: error.message 
            }));
        }
    }

    runAllTests(res) {
        const { execSync } = require('child_process');
        try {
            const output = execSync('npx playwright test', { 
                cwd: __dirname,
                encoding: 'utf-8'
            });
            res.writeHead(200);
            res.end(JSON.stringify({ 
                status: 'success',
                message: 'All tests executed',
                output: output
            }, null, 2));
        } catch (error) {
            res.writeHead(500);
            res.end(JSON.stringify({ 
                status: 'error',
                error: error.message 
            }));
        }
    }

    getTestResults(res) {
        const fs = require('fs');
        const path = require('path');
        try {
            const reportPath = path.join(__dirname, 'playwright-report', 'index.html');
            if (fs.existsSync(reportPath)) {
                res.writeHead(200);
                res.end(JSON.stringify({ 
                    status: 'Report available',
                    path: reportPath,
                    message: 'Run: npx playwright show-report'
                }, null, 2));
            } else {
                res.writeHead(404);
                res.end(JSON.stringify({ error: 'No test report found' }));
            }
        } catch (error) {
            res.writeHead(500);
            res.end(JSON.stringify({ error: error.message }));
        }
    }

    start() {
        this.server.listen(this.port, () => {
            console.log(`\n✅ MCP Server running on http://localhost:${this.port}`);
            console.log('\n📋 Available Endpoints:');
            console.log(`  GET  http://localhost:${this.port}/list-tests`);
            console.log(`  GET  http://localhost:${this.port}/run-test?name=clientApp`);
            console.log(`  GET  http://localhost:${this.port}/run-all-tests`);
            console.log(`  GET  http://localhost:${this.port}/test-results`);
            console.log('\n💡 Tip: Use curl or Postman to test these endpoints\n');
        });
    }
}

// Start the server
const server = new PlaywrightMCPServer(PORT);
server.start();

// Graceful shutdown
process.on('SIGINT', () => {
    console.log('\n✋ Shutting down MCP Server...');
    server.server.close(() => {
        console.log('✅ Server stopped');
        process.exit(0);
    });
});
