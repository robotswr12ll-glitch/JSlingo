// Full-stack track adapted into DevLingo's live exercise engine.
export const FULLSTACK_UNITS = [
  {
    "id": 6,
    "title": "Node.js & Backend",
    "subtitle": "Servers, routes, middleware",
    "color": "#FF9600",
    "icon": "server"
  },
  {
    "id": 7,
    "title": "APIs & Databases",
    "subtitle": "REST, SQL, auth",
    "color": "#1CB0F6",
    "icon": "database"
  },
  {
    "id": 8,
    "title": "Full-Stack & Frontend",
    "subtitle": "HTML, CSS, DOM, integration",
    "color": "#CE82FF",
    "icon": "palette"
  },
  {
    "id": 9,
    "title": "Git & GitHub Workflow",
    "subtitle": "Commits, branches, collaboration",
    "color": "#2FCBEF",
    "icon": "code"
  },
  {
    "id": 10,
    "title": "Debugging & Documentation",
    "subtitle": "Errors, stack traces, reliable research",
    "color": "#FF4B4B",
    "icon": "bug"
  },
  {
    "id": 11,
    "title": "React Fundamentals",
    "subtitle": "Components, state, effects",
    "color": "#00CD9C",
    "icon": "palette"
  },
  {
    "id": 12,
    "title": "TypeScript",
    "subtitle": "Types, unions, safe API data",
    "color": "#A560E8",
    "icon": "code"
  },
  {
    "id": 13,
    "title": "PostgreSQL & ORM",
    "subtitle": "Relational data, migrations, Prisma",
    "color": "#02B3A6",
    "icon": "database"
  },
  {
    "id": 14,
    "title": "Implementing Authentication",
    "subtitle": "Registration, login, sessions, access",
    "color": "#E23A75",
    "icon": "lock"
  },
  {
    "id": 15,
    "title": "Testing & Deployment",
    "subtitle": "Confidence, production, operations",
    "color": "#4788ED",
    "icon": "globe"
  }
];

export const FULLSTACK_LESSONS = [
  {
    "id": "u6-l1",
    "unit": 6,
    "title": "Node Basics",
    "type": "learn",
    "xpReward": 10,
    "mode": "console",
    "hook": "Node.js runs JavaScript OUTSIDE the browser — on servers. No DOM, no window. Instead you get process, files, networks. One language, both sides of the app.",
    "exercises": [
      {
        "kind": "quiz",
        "prompt": "Node.js is…",
        "options": [
          "A JavaScript runtime for servers",
          "A database",
          "A CSS framework",
          "A web browser"
        ],
        "answerIndex": 0,
        "explanation": "Node took Chrome's V8 engine and made it run on machines — that's why your JS skills transfer to the backend."
      },
      {
        "kind": "quiz",
        "prompt": "Which command runs app.js with Node?",
        "options": [
          "node app.js",
          "run app.js",
          "js app.js",
          "npm exec app.js"
        ],
        "answerIndex": 0,
        "explanation": "node  executes it. npm is for managing packages, not running files directly."
      },
      {
        "kind": "quiz",
        "prompt": "In Node, the global process object gives you access to…",
        "options": [
          "Environment & runtime info",
          "The DOM",
          "CSS styles",
          "Browser history"
        ],
        "answerIndex": 0,
        "explanation": "process.env holds environment variables, process.argv holds command-line arguments. There's no window or document in Node."
      },
      {
        "kind": "quiz",
        "prompt": "Which command creates a new Node project's package.json?",
        "options": [
          "npm init",
          "node new",
          "npm create app",
          "init node"
        ],
        "answerIndex": 0,
        "explanation": "npm init walks you through the metadata; npm init -y accepts defaults. package.json is the project's ID card + dependency list."
      },
      {
        "kind": "predict-output",
        "prompt": "You run: node app.js — what prints?",
        "code": "// file: app.js\nconsole.log('Server starting...');",
        "options": [
          "Server starting...",
          "Nothing",
          "undefined",
          "SyntaxError"
        ],
        "answerIndex": 0,
        "runButton": true,
        "explanation": "Node executes the file top to bottom — console.log works here just like in the browser."
      },
      {
        "kind": "quiz",
        "prompt": "package.json stores…",
        "options": [
          "Project metadata & dependencies",
          "Only CSS files",
          "Compiled binaries",
          "User passwords"
        ],
        "answerIndex": 0,
        "explanation": "Name, version, scripts, and every dependency with its version. NEVER put secrets in it."
      }
    ]
  },
  {
    "id": "u6-l2",
    "unit": 6,
    "title": "Modules",
    "type": "learn",
    "xpReward": 10,
    "mode": "console",
    "hook": "Modules split code across files so it stays organized. CommonJS uses require / module.exports; modern ES modules use import / export. Know both — you'll see both in the wild.",
    "exercises": [
      {
        "kind": "quiz",
        "prompt": "In CommonJS, how do you export something from a file?",
        "options": [
          "module.exports = ...",
          "return it",
          "send()",
          "export to global"
        ],
        "answerIndex": 0,
        "explanation": "Whatever you assign to module.exports is what require returns."
      },
      {
        "kind": "fill-blank",
        "prompt": "Import the add function from math.js in CommonJS.",
        "codeTemplate": "// math.js\nmodule.exports = { add }\n\n// app.js\nconst { add } = {{1}}('./math')",
        "blanks": [
          {
            "id": "1",
            "options": [
              "require",
              "import",
              "load",
              "fetch"
            ],
            "answerIndex": 0
          }
        ],
        "explanation": "require returns the module.exports object — destructuring pulls out just add. Note there's no .js extension needed (though it doesn't hurt)."
      },
      {
        "kind": "predict-output",
        "prompt": "What will this log?",
        "code": "// greet.js\nmodule.exports = function greet() {\n  return 'hi';\n}\n\n// app.js\nconst greet = require('./greet');\nconsole.log(greet());",
        "options": [
          "greet",
          "hi",
          "undefined",
          "module"
        ],
        "answerIndex": 1,
        "runButton": true,
        "explanation": "module.exports was set to the greet function itself — so greet() calls it directly."
      },
      {
        "kind": "quiz",
        "prompt": "What does ES module syntax look like for importing?",
        "options": [
          "import x from './x.js'",
          "require('./x')",
          "include('./x')",
          "using './x'"
        ],
        "answerIndex": 0,
        "explanation": "ES modules: import/export. CommonJS: require/module.exports. Both are everywhere in Node projects."
      },
      {
        "kind": "quiz",
        "prompt": "Why split code into modules?",
        "options": [
          "Reuse & organization",
          "It runs faster always",
          "It's required by JavaScript",
          "To use more memory"
        ],
        "answerIndex": 0,
        "explanation": "Small files with clear jobs: db.js talks to the database, routes.js defines endpoints, utils.js holds helpers."
      },
      {
        "kind": "write-code",
        "prompt": "Module drill: create an object `calc` with a method `add(a, b)`, then log `calc.add(2, 3)`.",
        "template": "vanilla",
        "starterFiles": {
          "/index.js": {
            "code": "const calc = {\n"
          },
          "/index.html": {
            "code": "<!doctype html><html><body><main><h1>Code lab</h1><p>Run the checks when your solution is ready.</p></main><script src=\"/index.js\"></script></body></html>",
            "readOnly": true
          }
        },
        "solutionFiles": {
          "/index.js": {
            "code": "const calc = {\n  add(a, b) {\n    return a + b;\n  }\n};\nconsole.log(calc.add(2, 3));"
          },
          "/index.html": {
            "code": "<!doctype html><html><body><main><h1>Code lab</h1><p>Run the checks when your solution is ready.</p></main><script src=\"/index.js\"></script></body></html>",
            "readOnly": true
          }
        },
        "checks": [
          {
            "type": "test",
            "code": ";(function(){var ok=calc.add(2,3)===5&&calc.add(-1,1)===0;console.log(ok?'PASS':'FAIL')})()",
            "matcher": "regex",
            "value": "PASS",
            "label": "Hidden behavior tests pass"
          }
        ],
        "hints": [
          "Module drill: create an object `calc` with a method `add(a, b)`, then log `calc.add(2, 3)`.",
          "Work through the requirement one statement at a time, then use the console to inspect the result.",
          "const calc = {\n  add(a, b) {\n    return a + b;\n  }\n};\nconsole.log(calc.add(2, 3));"
        ],
        "mode": "console",
        "explanation": "Methods are just functions stored as properties — exactly how Express apps are structured."
      }
    ]
  },
  {
    "id": "u6-l3",
    "unit": 6,
    "title": "Your First Server",
    "type": "learn",
    "xpReward": 10,
    "mode": "console",
    "hook": "Express is the classic Node web framework. app.get(path, handler) matches requests; the handler receives req (request) and res (response). res.send / res.json reply. app.listen starts the server.",
    "exercises": [
      {
        "kind": "quiz",
        "prompt": "Express is…",
        "options": [
          "A Node.js web framework",
          "A database",
          "A browser engine",
          "A CSS library"
        ],
        "answerIndex": 0,
        "explanation": "It handles routing, requests and responses so you don't build a server from raw parts."
      },
      {
        "kind": "predict-output",
        "prompt": "A browser requests GET / — what's the response body?",
        "code": "const app = require('express')();\napp.get('/', (req, res) => {\n  res.send('Hello');\n});\napp.listen(3000);",
        "options": [
          "Hello",
          "3000",
          "undefined",
          "Cannot GET /"
        ],
        "answerIndex": 0,
        "runButton": true,
        "explanation": "app.get('/') matches the request, and res.send('Hello') is the reply the browser receives."
      },
      {
        "kind": "fill-blank",
        "prompt": "Respond to GET requests at /users with JSON.",
        "codeTemplate": "app.{{1}}('/users', (req, res) => {\n  res.json([{ name: 'Ada' }]);\n})",
        "blanks": [
          {
            "id": "1",
            "options": [
              "get",
              "route",
              "listen",
              "use"
            ],
            "answerIndex": 0
          }
        ],
        "explanation": "get matches GET requests. There's also app.post, app.put, app.delete — matching HTTP methods."
      },
      {
        "kind": "quiz",
        "prompt": "In a route handler (req, res) => {...}, res is used to…",
        "options": [
          "Send the response",
          "Read the URL",
          "Connect to the database",
          "Log to a file"
        ],
        "answerIndex": 0,
        "explanation": "req = what the client sent. res = what you send back. res.json() sends JSON; res.send() sends text; res.status() sets the code."
      },
      {
        "kind": "predict-output",
        "prompt": "GET /hello/ada arrives. Response?",
        "code": "app.get('/hello/:name', (req, res) => {\n  res.send('Hi ' + req.params.name);\n});",
        "options": [
          "Hi ada",
          "Hi :name",
          "Hi undefined",
          "Hi req"
        ],
        "answerIndex": 0,
        "runButton": true,
        "explanation": ":name is a URL parameter — its value lands in req.params.name. This is how /users/42 fetches user 42."
      },
      {
        "kind": "quiz",
        "prompt": "app.listen(3000) does what?",
        "options": [
          "Starts the server, listening on port 3000",
          "Listens for mouse clicks",
          "Opens port 3000 in your browser",
          "Loads a module"
        ],
        "answerIndex": 0,
        "explanation": "The process keeps running, waiting for connections on that port. localhost:3000 is your app."
      }
    ]
  },
  {
    "id": "u6-l4",
    "unit": 6,
    "title": "Routes & Middleware",
    "type": "learn",
    "xpReward": 10,
    "mode": "console",
    "hook": "Middleware are functions that run in the middle: (req, res, next). They can inspect or modify the request, then call next() to pass control along. Express chains them in order.",
    "exercises": [
      {
        "kind": "quiz",
        "prompt": "Middleware is…",
        "options": [
          "A function running between request and response",
          "A CSS pattern",
          "A database table",
          "An error type"
        ],
        "answerIndex": 0,
        "explanation": "Logging, auth checks, body parsing, static files — all middleware. app.use() mounts them."
      },
      {
        "kind": "fill-blank",
        "prompt": "Log every incoming request's HTTP method.",
        "codeTemplate": "app.use({{1}})",
        "blanks": [
          {
            "id": "1",
            "options": [
              "(req, res, next) => { console.log(req.method); next(); }",
              "(req) => console.log(req.method)",
              "() => next",
              "res.send('log')"
            ],
            "answerIndex": 0
          }
        ],
        "explanation": "Middleware needs the full (req, res, next) signature — and MUST call next(), or the request hangs forever. Option 2 never releases control!"
      },
      {
        "kind": "quiz",
        "prompt": "What must middleware usually call to hand control to the next handler?",
        "options": [
          "next()",
          "done()",
          "res.end()",
          "pass()"
        ],
        "answerIndex": 0,
        "explanation": "Without next(), the chain stops. With it, the request flows on to the next matching route."
      },
      {
        "kind": "predict-output",
        "prompt": "A GET / request arrives. What's logged, in order?",
        "code": "app.use((req, res, next) => {\n  console.log('A');\n  next();\n});\napp.get('/', (req, res) => {\n  console.log('B');\n  res.send('ok');\n});",
        "options": [
          "A then B",
          "B then A",
          "A only",
          "B only"
        ],
        "answerIndex": 0,
        "runButton": true,
        "explanation": "Middleware runs first, calls next(), then the route handler runs. Order = app.use and routes appear top to bottom."
      },
      {
        "kind": "quiz",
        "prompt": "req.body contains…",
        "options": [
          "Data the client sent in the request body",
          "URL parameters",
          "Response headers",
          "The server's config"
        ],
        "answerIndex": 0,
        "explanation": "Form submissions and API POSTs arrive here — but only after express.json() parses them."
      },
      {
        "kind": "fill-blank",
        "prompt": "Enable parsing of JSON request bodies.",
        "codeTemplate": "app.use(express.{{1}}())",
        "blanks": [
          {
            "id": "1",
            "options": [
              "json",
              "body",
              "urlencoded",
              "static"
            ],
            "answerIndex": 0
          }
        ],
        "explanation": "express.json() is the middleware that fills req.body for JSON requests. urlencoded handles classic HTML forms; static serves files."
      }
    ]
  },
  {
    "id": "u6-l5",
    "unit": 6,
    "title": "Environment & Config",
    "type": "learn",
    "xpReward": 10,
    "mode": "console",
    "hook": "Secrets (DB passwords, API keys) NEVER go in your code. They live in environment variables, read via process.env. The ?? operator gives defaults: process.env.PORT ?? 3000.",
    "exercises": [
      {
        "kind": "quiz",
        "prompt": "Database passwords and API keys should live in…",
        "options": [
          "Environment variables",
          "Your source code",
          "An HTML file",
          "The URL"
        ],
        "answerIndex": 0,
        "explanation": "Code gets committed and shared; env vars stay on the machine. Anyone with your repo should still have zero secrets."
      },
      {
        "kind": "quiz",
        "prompt": "process.env.PORT ?? 3000 means…",
        "options": [
          "Use the PORT env var, or 3000 if it's missing",
          "Always 3000",
          "Add 3000 to PORT",
          "PORT is deleted"
        ],
        "answerIndex": 0,
        "explanation": "?? is the nullish coalescing operator — it supplies a fallback when the left side is null/undefined."
      },
      {
        "kind": "fill-blank",
        "prompt": "Read the database URL from the environment.",
        "codeTemplate": "const dbUrl = process.env.{{1}}",
        "blanks": [
          {
            "id": "1",
            "options": [
              "DATABASE_URL",
              "DB.URL",
              "env.DB_URL",
              "config.db"
            ],
            "answerIndex": 0
          }
        ],
        "explanation": "Convention: SCREAMING_SNAKE_CASE names like DATABASE_URL, JWT_SECRET, NODE_ENV."
      },
      {
        "kind": "quiz",
        "prompt": "How do .env files get loaded in Node?",
        "options": [
          "A package like dotenv",
          "Automatically — Node reads them",
          "require('.env')",
          "fs.readFile is built in for this"
        ],
        "answerIndex": 0,
        "explanation": "dotenv loads .env into process.env at startup. You import/configure it once, early."
      },
      {
        "kind": "quiz",
        "prompt": "Why must .env never be committed to git?",
        "options": [
          "It contains secrets",
          "It's too small",
          "Git rejects it",
          "It slows Node down"
        ],
        "answerIndex": 0,
        "explanation": "Push it once and your secrets are in history forever — even if you delete the file later. Add .env to .gitignore on day one."
      },
      {
        "kind": "quiz",
        "prompt": "Best practice for errors in production:",
        "options": [
          "Log details privately, send the client a generic message",
          "Send stack traces to everyone",
          "Disable all logging",
          "Show the DB password in the error"
        ],
        "answerIndex": 0,
        "explanation": "Stack traces and internals leak your architecture to attackers. 500 + a generic 'Something went wrong' for clients; full details in server logs."
      }
    ]
  },
  {
    "id": "u6-l6",
    "unit": 6,
    "title": "Request Data Deep Dive",
    "type": "learn",
    "xpReward": 10,
    "mode": "console",
    "hook": "Three ways data arrives: req.params (URL path, /users/:id), req.query (after ?, ?a=1&b=2), req.body (payload). Knowing which is which ends half of all backend bugs.",
    "exercises": [
      {
        "kind": "quiz",
        "prompt": "For GET /search?q=node — where does q live?",
        "options": [
          "req.query.q",
          "req.params.q",
          "req.body.q",
          "req.q"
        ],
        "answerIndex": 0,
        "explanation": "Everything after ? is the query string: req.query = { q: 'node' }."
      },
      {
        "kind": "quiz",
        "prompt": "For /users/:id with /users/42 — where does 42 end up?",
        "options": [
          "req.params.id",
          "req.query.id",
          "req.body.id",
          "req.url.id"
        ],
        "answerIndex": 0,
        "explanation": "Route parameters are defined in the path with : and read from req.params."
      },
      {
        "kind": "predict-output",
        "prompt": "GET /add?a=2&b=3 — what's the response?",
        "code": "app.get('/add', (req, res) => {\n  const sum = Number(req.query.a) + Number(req.query.b);\n  res.send(String(sum));\n});",
        "options": [
          "5",
          "23",
          "NaN",
          "ab"
        ],
        "answerIndex": 0,
        "runButton": true,
        "explanation": "Query values arrive as STRINGS — '2' + '3' would be '23'. Number() converts them to real numbers first."
      },
      {
        "kind": "fill-blank",
        "prompt": "Read the user data sent by the client in the request.",
        "codeTemplate": "app.post('/users', (req, res) => {\n  const user = req.{{1}};\n  res.status(201).json(user);\n})",
        "blanks": [
          {
            "id": "1",
            "options": [
              "body",
              "params",
              "query",
              "headers"
            ],
            "answerIndex": 0
          }
        ],
        "explanation": "POST data rides in the body, parsed by express.json(). status(201) means 'created'."
      },
      {
        "kind": "quiz",
        "prompt": "res.status(201) signals…",
        "options": [
          "Created",
          "OK",
          "Not found",
          "Server error"
        ],
        "answerIndex": 0,
        "explanation": "200 OK is generic success; 201 Created specifically answers successful POSTs. Codes are a language — speak it."
      },
      {
        "kind": "write-code",
        "prompt": "Practical drill: write a function `parseQuery(str)` that turns `'a=1&b=2'` into `{ a: '1', b: '2' }`, then log `parseQuery('x=5').x`.",
        "template": "vanilla",
        "starterFiles": {
          "/index.js": {
            "code": "function parseQuery(str) {\n  // split on '&', then on '='\n}\n"
          },
          "/index.html": {
            "code": "<!doctype html><html><body><main><h1>Code lab</h1><p>Run the checks when your solution is ready.</p></main><script src=\"/index.js\"></script></body></html>",
            "readOnly": true
          }
        },
        "solutionFiles": {
          "/index.js": {
            "code": "function parseQuery(str) {\n  const out = {};\n  for (const pair of str.split('&')) {\n    const [key, value] = pair.split('=');\n    out[key] = value;\n  }\n  return out;\n}\nconsole.log(parseQuery('x=5').x);"
          },
          "/index.html": {
            "code": "<!doctype html><html><body><main><h1>Code lab</h1><p>Run the checks when your solution is ready.</p></main><script src=\"/index.js\"></script></body></html>",
            "readOnly": true
          }
        },
        "checks": [
          {
            "type": "test",
            "code": ";(function(){var r=parseQuery('a=1&b=2');console.log(r.a==='1'&&r.b==='2'?'PASS':'FAIL')})()",
            "matcher": "regex",
            "value": "PASS",
            "label": "Hidden behavior tests pass"
          }
        ],
        "hints": [
          "Practical drill: write a function `parseQuery(str)` that turns `'a=1&b=2'` into `{ a: '1', b: '2' }`, then log `parseQuery('x=5').x`.",
          "Work through the requirement one statement at a time, then use the console to inspect the result.",
          "function parseQuery(str) {\n  const out = {};\n  for (const pair of str.split('&')) {\n    const [key, value] = pair.split('=');\n    out[key] = value;\n  }\n  return out;\n}\nconsole.log(parseQuery('x=5').x);"
        ],
        "mode": "console",
        "explanation": "This is literally how Express parses req.query. split, destructure, build the object."
      }
    ]
  },
  {
    "id": "u7-l1",
    "unit": 7,
    "title": "REST APIs",
    "type": "learn",
    "xpReward": 10,
    "mode": "console",
    "hook": "REST maps CRUD onto HTTP: GET reads, POST creates, PUT/PATCH updates, DELETE removes. Each resource gets a URL — /api/users is a collection, /api/users/42 is one item.",
    "exercises": [
      {
        "kind": "quiz",
        "prompt": "In REST, GET is for…",
        "options": [
          "Reading data",
          "Creating data",
          "Deleting data",
          "Styling pages"
        ],
        "answerIndex": 0,
        "explanation": "GET requests should be safe and repeatable — they read, never modify."
      },
      {
        "kind": "quiz",
        "prompt": "Which HTTP method creates a resource?",
        "options": [
          "POST",
          "GET",
          "HEAD",
          "OPTIONS"
        ],
        "answerIndex": 0,
        "explanation": "POST /api/users with a JSON body creates a new user. The server answers 201 with the created item."
      },
      {
        "kind": "quiz",
        "prompt": "PUT and PATCH typically…",
        "options": [
          "Update data",
          "Delete data",
          "Read data",
          "Log requests"
        ],
        "answerIndex": 0,
        "explanation": "PATCH changes part of a resource; PUT replaces it entirely. Both update."
      },
      {
        "kind": "predict-output",
        "prompt": "In REST terms, this request means…",
        "code": "// your routes\nGET /api/users/42",
        "options": [
          "Read user 42",
          "Delete user 42",
          "Update user 42",
          "Create 42 users"
        ],
        "answerIndex": 0,
        "runButton": true,
        "explanation": "GET on a specific URL = read that resource. The verb defines the action; the URL defines the target."
      },
      {
        "kind": "fill-blank",
        "prompt": "Complete the CRUD route table.",
        "codeTemplate": "app.get('/posts', getPosts)\napp.{{1}}('/posts', createPost)\napp.delete('/posts/:id', deletePost)",
        "blanks": [
          {
            "id": "1",
            "options": [
              "post",
              "get",
              "put",
              "use"
            ],
            "answerIndex": 0
          }
        ],
        "explanation": "POST creates. A full table usually also has PUT/PATCH /posts/:id for updates."
      },
      {
        "kind": "quiz",
        "prompt": "In a REST API, a resource is identified by…",
        "options": [
          "A URL",
          "A password",
          "A CSS class",
          "A port number"
        ],
        "answerIndex": 0,
        "explanation": "Everything is a resource with an address. Clean URLs are API design."
      }
    ]
  },
  {
    "id": "u7-l2",
    "unit": 7,
    "title": "Status Codes",
    "type": "learn",
    "xpReward": 10,
    "mode": "console",
    "hook": "Status codes are the server's reply language: 2xx success, 3xx redirects, 4xx client messed up, 5xx server messed up. Using the right code is half of good API design.",
    "exercises": [
      {
        "kind": "quiz",
        "prompt": "HTTP 404 means…",
        "options": [
          "Not found",
          "Success",
          "Server error",
          "Created"
        ],
        "answerIndex": 0,
        "explanation": "The classic. The URL doesn't match anything — wrong route, or the id doesn't exist."
      },
      {
        "kind": "quiz",
        "prompt": "HTTP 500 means…",
        "options": [
          "Server error",
          "Not found",
          "Redirect",
          "OK"
        ],
        "answerIndex": 0,
        "explanation": "5xx = your server's fault: unhandled exception, DB down. The client can retry; you should fix it."
      },
      {
        "kind": "quiz",
        "prompt": "Which status code means plain success?",
        "options": [
          "200",
          "404",
          "500",
          "301"
        ],
        "answerIndex": 0,
        "explanation": "200 OK is the everyday success. 201 for creates, 204 for successful deletes with no body."
      },
      {
        "kind": "quiz",
        "prompt": "A client DELETEs /api/todos/999 but it doesn't exist. Best response?",
        "options": [
          "404 Not Found",
          "200 OK",
          "201 Created",
          "302 Found"
        ],
        "answerIndex": 0,
        "explanation": "Saying 'deleted' for something that isn't there is a lie — 404 is honest. (Some APIs return 204 anyway; knowing the debate is what matters.)"
      },
      {
        "kind": "quiz",
        "prompt": "401 vs 403 — which is right?",
        "options": [
          "401 = not logged in; 403 = logged in but not allowed",
          "They're identical",
          "403 = not found",
          "401 = server crash"
        ],
        "answerIndex": 0,
        "explanation": "401 Unauthorized: who ARE you? 403 Forbidden: I know you — and no."
      },
      {
        "kind": "fill-blank",
        "prompt": "Respond properly to a request for a missing resource.",
        "codeTemplate": "res.status({{1}}).json({ error: 'Not found' })",
        "blanks": [
          {
            "id": "1",
            "options": [
              "404",
              "200",
              "500",
              "302"
            ],
            "answerIndex": 0
          }
        ],
        "explanation": "404 + a JSON error body. Pair the code with a helpful message — future-you will thank present-you."
      }
    ]
  },
  {
    "id": "u7-l3",
    "unit": 7,
    "title": "CRUD & JSON",
    "type": "learn",
    "xpReward": 10,
    "mode": "console",
    "hook": "APIs speak JSON. res.json(data) serializes automatically and sets the content type. A full CRUD flow: validate input → touch the database → respond with the right status.",
    "exercises": [
      {
        "kind": "quiz",
        "prompt": "CRUD stands for…",
        "options": [
          "Create, Read, Update, Delete",
          "Code, Run, Use, Debug",
          "Connect, Route, Use, Deliver",
          "Copy, Replace, Undo, Drop"
        ],
        "answerIndex": 0,
        "explanation": "Every backend ever is CRUD in a trench coat. Master it and you can build anything."
      },
      {
        "kind": "predict-output",
        "prompt": "A client GETs /api/todos. What format comes back?",
        "code": "app.get('/api/todos', (req, res) => {\n  res.json(todos);\n});",
        "options": [
          "A JSON array",
          "An HTML page",
          "A CSV file",
          "A plain number"
        ],
        "answerIndex": 0,
        "runButton": true,
        "explanation": "res.json serializes the array — the client receives something like [{\"id\":1,\"text\":\"learn\"}]."
      },
      {
        "kind": "fill-blank",
        "prompt": "Send back the created item with the correct status.",
        "codeTemplate": "app.post('/todos', (req, res) => {\n  const todo = req.body;\n  todos.push(todo);\n  res.{{1}}(todo);\n})",
        "blanks": [
          {
            "id": "1",
            "options": [
              "status(201).json",
              "json().status(201)",
              "send(201)",
              "return 201"
            ],
            "answerIndex": 0
          }
        ],
        "explanation": "Chain them: set the status, then send the JSON body. res.json().status() would send before setting — too late."
      },
      {
        "kind": "quiz",
        "prompt": "res.json() automatically…",
        "options": [
          "Serializes to JSON and sets Content-Type",
          "Compresses the payload",
          "Validates your schema",
          "Caches the response"
        ],
        "answerIndex": 0,
        "explanation": "One call, two jobs done. Sending JSON by hand with res.send(JSON.stringify(x)) sets the wrong content type."
      },
      {
        "kind": "write-code",
        "prompt": "Drill: push `{ title: 'Learn Node' }` onto the todos array, then log `todos.length`.",
        "template": "vanilla",
        "starterFiles": {
          "/index.js": {
            "code": "const todos = []\n"
          },
          "/index.html": {
            "code": "<!doctype html><html><body><main><h1>Code lab</h1><p>Run the checks when your solution is ready.</p></main><script src=\"/index.js\"></script></body></html>",
            "readOnly": true
          }
        },
        "solutionFiles": {
          "/index.js": {
            "code": "const todos = [];\ntodos.push({ title: 'Learn Node' });\nconsole.log(todos.length);"
          },
          "/index.html": {
            "code": "<!doctype html><html><body><main><h1>Code lab</h1><p>Run the checks when your solution is ready.</p></main><script src=\"/index.js\"></script></body></html>",
            "readOnly": true
          }
        },
        "checks": [
          {
            "type": "console",
            "matcher": "regex",
            "value": "1",
            "label": "Output includes \"1\""
          }
        ],
        "hints": [
          "Drill: push `{ title: 'Learn Node' }` onto the todos array, then log `todos.length`.",
          "Work through the requirement one statement at a time, then use the console to inspect the result.",
          "const todos = [];\ntodos.push({ title: 'Learn Node' });\nconsole.log(todos.length);"
        ],
        "mode": "console",
        "explanation": "This is the C in CRUD — the array is standing in for a database table here."
      },
      {
        "kind": "quiz",
        "prompt": "A typical success response to DELETE is…",
        "options": [
          "204 No Content",
          "404",
          "302",
          "503"
        ],
        "answerIndex": 0,
        "explanation": "204 says 'done, nothing to show you'. 200 with a confirmation message is also fine."
      }
    ]
  },
  {
    "id": "u7-l4",
    "unit": 7,
    "title": "SQL Basics",
    "type": "learn",
    "xpReward": 10,
    "mode": "console",
    "hook": "SQL queries read like sentences: SELECT columns FROM table WHERE condition. Relational databases store data in tables with rows and columns — and a primary key uniquely identifies each row.",
    "exercises": [
      {
        "kind": "quiz",
        "prompt": "SQL is…",
        "options": [
          "The language of relational databases",
          "A JavaScript framework",
          "A web server",
          "A CSS tool"
        ],
        "answerIndex": 0,
        "explanation": "PostgreSQL, MySQL, SQLite — same SQL language, different engines. Learn once, use everywhere."
      },
      {
        "kind": "fill-blank",
        "prompt": "Write the query that reads ALL columns from users.",
        "codeTemplate": "{{1}} * FROM users",
        "blanks": [
          {
            "id": "1",
            "options": [
              "SELECT",
              "GET",
              "FETCH",
              "FIND"
            ],
            "answerIndex": 0
          }
        ],
        "explanation": "SELECT chooses columns; * means all of them. FROM names the table."
      },
      {
        "kind": "quiz",
        "prompt": "SELECT * FROM users WHERE age > 18 returns…",
        "options": [
          "Users older than 18",
          "The first 18 users",
          "All users",
          "An error"
        ],
        "answerIndex": 0,
        "explanation": "WHERE filters rows — only rows matching the condition come back."
      },
      {
        "kind": "fill-blank",
        "prompt": "Add a new user named Ada.",
        "codeTemplate": "INSERT {{1}} users (name) VALUES ('Ada')",
        "blanks": [
          {
            "id": "1",
            "options": [
              "INTO",
              "TO",
              "IN",
              "SET"
            ],
            "answerIndex": 0
          }
        ],
        "explanation": "INSERT INTO table (columns) VALUES (values). The column list and values line up in order."
      },
      {
        "kind": "quiz",
        "prompt": "A primary key…",
        "options": [
          "Uniquely identifies each row",
          "Speeds up CSS",
          "Encrypts the table",
          "Creates tables"
        ],
        "answerIndex": 0,
        "explanation": "Usually an auto-incrementing id. Every table should have one — it's how you say 'THIS row'."
      },
      {
        "kind": "predict-output",
        "prompt": "What does this statement do?",
        "code": "UPDATE users SET name = 'Grace' WHERE id = 1;",
        "options": [
          "Renames user 1 to 'Grace'",
          "Creates a user called Grace",
          "Deletes user 1",
          "Drops the table"
        ],
        "answerIndex": 0,
        "runButton": true,
        "explanation": "UPDATE changes, WHERE aims. Forgetting WHERE updates EVERY row — one of the most dangerous typos in SQL."
      }
    ]
  },
  {
    "id": "u7-l5",
    "unit": 7,
    "title": "Databases in Node",
    "type": "learn",
    "xpReward": 10,
    "mode": "console",
    "hook": "You rarely write raw SQL strings in app code — query builders and ORMs (Prisma, Knex) let you talk to the DB in JavaScript. And NEVER concatenate user input into SQL — parameterized queries stop SQL injection.",
    "exercises": [
      {
        "kind": "quiz",
        "prompt": "An ORM or query builder (like Prisma) lets you…",
        "options": [
          "Talk to the database using JavaScript objects",
          "Style pages",
          "Host the server",
          "Write HTML faster"
        ],
        "answerIndex": 0,
        "explanation": "prisma.user.findMany() instead of hand-written SELECTs — plus type safety and injection protection for free."
      },
      {
        "kind": "fill-blank",
        "prompt": "Fetch the user with id 1 using Prisma-style syntax.",
        "codeTemplate": "const user = await prisma.user.{{1}}({\n  where: { id: 1 }\n})",
        "blanks": [
          {
            "id": "1",
            "options": [
              "findUnique",
              "SELECT",
              "getById",
              "fetch"
            ],
            "answerIndex": 0
          }
        ],
        "explanation": "where describes the condition — the query builder translates it to SQL safely."
      },
      {
        "kind": "quiz",
        "prompt": "SQL injection is prevented by…",
        "options": [
          "Parameterized queries / placeholders",
          "String concatenation",
          "Hiding the URL",
          "Longer passwords"
        ],
        "answerIndex": 0,
        "explanation": "'SELECT * FROM users WHERE id = ' + req.params.id lets an attacker type anything. Placeholders ($1, ?) treat input as DATA, never code."
      },
      {
        "kind": "quiz",
        "prompt": "NoSQL databases like MongoDB store data as…",
        "options": [
          "Documents similar to JSON",
          "Only tables",
          "CSS files",
          "Excel sheets only"
        ],
        "answerIndex": 0,
        "explanation": "A Mongo document looks like the JS objects you already know: { name: 'Ada', tags: ['admin'] }."
      },
      {
        "kind": "predict-output",
        "prompt": "In this query, $1 is…",
        "code": "const user = await db.query(\n  'SELECT * FROM users WHERE id = $1',\n  [1]\n);",
        "options": [
          "A parameter placeholder",
          "A dollar amount",
          "Invalid SQL",
          "The first column name"
        ],
        "answerIndex": 0,
        "runButton": true,
        "explanation": "The driver swaps in the value from the array, safely. This is the parameterized pattern that defeats injection."
      },
      {
        "kind": "quiz",
        "prompt": "Why create ONE database connection and reuse it?",
        "options": [
          "Connection pooling is efficient",
          "It's required by law",
          "It uses more memory",
          "It prevents JSON"
        ],
        "answerIndex": 0,
        "explanation": "Opening a connection is slow and expensive. A pool keeps a few warm connections ready — every route shares them."
      }
    ]
  },
  {
    "id": "u7-l6",
    "unit": 7,
    "title": "Authentication Basics",
    "type": "learn",
    "xpReward": 10,
    "mode": "console",
    "hook": "Auth has three pillars: hash passwords with salt (bcrypt) so leaks aren't fatal, sign tokens (JWT) to prove identity across requests, and serve everything over HTTPS. Never roll your own crypto.",
    "exercises": [
      {
        "kind": "quiz",
        "prompt": "Passwords in the database must be stored…",
        "options": [
          "Hashed with a salt",
          "In plain text",
          "In localStorage",
          "In the URL"
        ],
        "answerIndex": 0,
        "explanation": "Hashing is one-way — even if the DB leaks, attackers get gibberish. A salt defeats rainbow tables."
      },
      {
        "kind": "quiz",
        "prompt": "bcrypt is…",
        "options": [
          "A password-hashing library",
          "A database",
          "A web framework",
          "A browser API"
        ],
        "answerIndex": 0,
        "explanation": "It hashes slowly ON PURPOSE — that makes brute-force attacks painful. Fast hashes like SHA-256 are wrong for passwords."
      },
      {
        "kind": "quiz",
        "prompt": "A JWT (JSON Web Token) is used to…",
        "options": [
          "Prove identity across requests",
          "Compress images",
          "Style the UI",
          "Store passwords"
        ],
        "answerIndex": 0,
        "explanation": "After login, the server signs a token; the client sends it with every request. Stateless auth."
      },
      {
        "kind": "fill-blank",
        "prompt": "Create a signed token containing the user's id.",
        "codeTemplate": "const token = jwt.{{1}}({ id: user.id }, SECRET)",
        "blanks": [
          {
            "id": "1",
            "options": [
              "sign",
              "verify",
              "encode",
              "hash"
            ],
            "answerIndex": 0
          }
        ],
        "explanation": "jwt.sign creates, jwt.verify checks. The SECRET must live in an environment variable — never in code."
      },
      {
        "kind": "quiz",
        "prompt": "On each authenticated request, the server…",
        "options": [
          "Verifies the token's signature",
          "Asks for the password again",
          "Resets the database",
          "Logs the user out"
        ],
        "answerIndex": 0,
        "explanation": "A valid signature + trusted payload = identity proven. Middleware does this check before protected routes."
      },
      {
        "kind": "quiz",
        "prompt": "Why is HTTPS essential for login?",
        "options": [
          "It encrypts credentials in transit",
          "It makes JavaScript faster",
          "JWT requires it",
          "It stops SQL injection"
        ],
        "answerIndex": 0,
        "explanation": "Over plain HTTP, anyone on the network can read the password. HTTPS encrypts everything between browser and server."
      }
    ]
  },
  {
    "id": "u8-l1",
    "unit": 8,
    "title": "HTML Structure",
    "type": "learn",
    "xpReward": 10,
    "mode": "console",
    "hook": "HTML is the skeleton: tags describe structure. Browsers forgive a lot, but clean, semantic markup matters — it's what CSS hooks onto and what screen readers use.",
    "exercises": [
      {
        "kind": "quiz",
        "prompt": "Which tag is the largest heading?",
        "options": [
          "",
          "",
          "",
          ""
        ],
        "answerIndex": 0,
        "explanation": "h1 is biggest, h6 smallest.  is metadata,  is a page section — different things!"
      },
      {
        "kind": "fill-blank",
        "prompt": "Make this text a working link to the site.",
        "codeTemplate": "<a {{1}}=\"https://devlingo.dev\">Visit</a>",
        "blanks": [
          {
            "id": "1",
            "options": [
              "href",
              "src",
              "link",
              "url"
            ],
            "answerIndex": 0
          }
        ],
        "explanation": " uses href. src is for , ,  — the two are a classic mix-up."
      },
      {
        "kind": "quiz",
        "prompt": "Which tag creates a clickable button?",
        "options": [
          "",
          "",
          "",
          ""
        ],
        "answerIndex": 0,
        "explanation": " is semantic and keyboard-accessible for free. Don't fake it with a ."
      },
      {
        "kind": "predict-output",
        "prompt": "How many list items render?",
        "code": "<ul>\n  <li>JavaScript</li>\n  <li>Node.js</li>\n</ul>",
        "options": [
          "2",
          "1",
          "3",
          "0"
        ],
        "answerIndex": 0,
        "runButton": true,
        "explanation": "Each  is one item inside the unordered list . Two items, two bullets."
      },
      {
        "kind": "quiz",
        "prompt": "Which attribute provides an  with its image file?",
        "options": [
          "src",
          "href",
          "alt",
          "file"
        ],
        "answerIndex": 0,
        "explanation": "src points to the image URL. alt is the text description — also required for accessibility."
      },
      {
        "kind": "quiz",
        "prompt": "Where does the visible page content go?",
        "options": [
          "",
          "",
          "",
          ""
        ],
        "answerIndex": 0,
        "explanation": " holds metadata and the tab title;  holds everything rendered on screen."
      }
    ]
  },
  {
    "id": "u8-l2",
    "unit": 8,
    "title": "CSS Styling",
    "type": "learn",
    "xpReward": 10,
    "mode": "console",
    "hook": "CSS selects elements and sets properties. # selects by id, . by class. Flexbox (display: flex) arranges children in rows or columns — it's how most modern layouts are built.",
    "exercises": [
      {
        "kind": "quiz",
        "prompt": "Which property changes TEXT color?",
        "options": [
          "color",
          "text-color",
          "font-color",
          "fg"
        ],
        "answerIndex": 0,
        "explanation": "color styles text. background (or background-color) styles behind it."
      },
      {
        "kind": "fill-blank",
        "prompt": "Round the card's corners.",
        "codeTemplate": ".card {\n  {{1}}: 8px;\n}",
        "blanks": [
          {
            "id": "1",
            "options": [
              "border-radius",
              "corner-round",
              "radius",
              "curve"
            ],
            "answerIndex": 0
          }
        ],
        "explanation": "border-radius: 8px gives soft corners. Push it to 999px for pill shapes."
      },
      {
        "kind": "quiz",
        "prompt": "Which selector targets an element with id=\"logo\"?",
        "options": [
          "#logo",
          ".logo",
          "logo",
          "*logo"
        ],
        "answerIndex": 0,
        "explanation": "# is id, . is class. Ids are unique; classes repeat across many elements."
      },
      {
        "kind": "predict-output",
        "prompt": "Go — what color is its TEXT?",
        "code": ".btn {\n  background: blue;\n  color: white;\n}",
        "options": [
          "white",
          "blue",
          "black",
          "transparent"
        ],
        "answerIndex": 0,
        "runButton": true,
        "explanation": "color = text color, background = behind it. White text on the blue button."
      },
      {
        "kind": "quiz",
        "prompt": "display: flex is for…",
        "options": [
          "Laying out children in a row or column",
          "Making text bold",
          "Hiding elements",
          "Adding borders"
        ],
        "answerIndex": 0,
        "explanation": "Flexbox distributes space along one axis — centering, gaps, alignment without hacks."
      },
      {
        "kind": "fill-blank",
        "prompt": "Center the title text horizontally.",
        "codeTemplate": ".title {\n  text-{{1}}: center;\n}",
        "blanks": [
          {
            "id": "1",
            "options": [
              "align",
              "center",
              "middle",
              "justify"
            ],
            "answerIndex": 0
          }
        ],
        "explanation": "text-align handles inline text; justify-content is flexbox's alignment. Another classic mix-up."
      }
    ]
  },
  {
    "id": "u8-l3",
    "unit": 8,
    "title": "DOM with JavaScript",
    "type": "learn",
    "xpReward": 10,
    "mode": "console",
    "hook": "The DOM is the page as a live JS object tree. querySelector grabs elements, textContent changes text, classList toggles styles, createElement + append build new nodes. THIS is how JS meets HTML.",
    "exercises": [
      {
        "kind": "quiz",
        "prompt": "document.querySelector('h1') returns…",
        "options": [
          "The first matching element",
          "All matching elements",
          "A string",
          "A Promise"
        ],
        "answerIndex": 0,
        "explanation": "querySelector takes CSS selectors and returns one element (or null). querySelectorAll returns all of them."
      },
      {
        "kind": "fill-blank",
        "prompt": "Change the heading's text.",
        "codeTemplate": "const el = document.querySelector('h1');\nel.{{1}} = 'Hello, DevLingo!';",
        "blanks": [
          {
            "id": "1",
            "options": [
              "textContent",
              "innerHTML only",
              "value",
              "html"
            ],
            "answerIndex": 0
          }
        ],
        "explanation": "textContent sets plain text safely. value is for form inputs — not headings."
      },
      {
        "kind": "quiz",
        "prompt": "Which creates a new DOM element?",
        "options": [
          "document.createElement('div')",
          "new Element('div')",
          "document.newDiv()",
          "make('')"
        ],
        "answerIndex": 0,
        "explanation": "createElement makes it; appendChild (or append) places it in the page. Until then it floats in memory."
      },
      {
        "kind": "predict-output",
        "prompt": "What happens?",
        "code": "const p = document.querySelector('p');\np.classList.add('done');",
        "options": [
          "p gains the class 'done'",
          "p is deleted",
          "The text becomes 'done'",
          "It throws an error"
        ],
        "answerIndex": 0,
        "runButton": true,
        "explanation": "classList.add/remove/toggle manipulates CSS classes — the styling follows automatically from your stylesheet."
      },
      {
        "kind": "quiz",
        "prompt": "Which REMOVES an element from the page?",
        "options": [
          "el.remove()",
          "el.delete()",
          "remove(el)",
          "el.kill()"
        ],
        "answerIndex": 0,
        "explanation": "el.remove() is the modern way. (el.parentNode.removeChild(el) is the old ritual.)"
      },
      {
        "kind": "quiz",
        "prompt": "textContent vs innerHTML with user data:",
        "options": [
          "textContent is safe — it never parses HTML",
          "They're identical",
          "innerHTML is always safer",
          "innerHTML only works on inputs"
        ],
        "answerIndex": 0,
        "explanation": "el.innerHTML = userInput runs whatever HTML the user typed — an XSS hole. Prefer textContent for untrusted text."
      }
    ]
  },
  {
    "id": "u8-l4",
    "unit": 8,
    "title": "Events",
    "type": "learn",
    "xpReward": 10,
    "mode": "console",
    "hook": "Events make pages interactive: clicks, typing, submits. addEventListener('click', fn) registers a reaction. In handlers, event.preventDefault() stops the browser's default behavior — like a form reloading the page.",
    "exercises": [
      {
        "kind": "quiz",
        "prompt": "Which registers a click handler?",
        "options": [
          "el.addEventListener('click', fn)",
          "el.onClick(fn)",
          "el.click = fn",
          "listen(el, 'click')"
        ],
        "answerIndex": 0,
        "explanation": "addEventListener is the standard; you can attach several listeners to the same event."
      },
      {
        "kind": "fill-blank",
        "prompt": "Log 'clicked' when the button is pressed.",
        "codeTemplate": "btn.addEventListener('click', {{1}})",
        "blanks": [
          {
            "id": "1",
            "options": [
              "() => console.log('clicked')",
              "console.log('clicked')",
              "'clicked'",
              "click('clicked')"
            ],
            "answerIndex": 0
          }
        ],
        "explanation": "The listener must be a function to call LATER. Passing console.log('clicked') executes it immediately during setup."
      },
      {
        "kind": "quiz",
        "prompt": "event.preventDefault() in a submit handler…",
        "options": [
          "Stops the default behavior (like the page reloading)",
          "Removes the form",
          "Deletes the event",
          "Pauses all JavaScript"
        ],
        "answerIndex": 0,
        "explanation": "Classic pattern: intercept the form's submit, prevent the reload, and handle the data with fetch instead."
      },
      {
        "kind": "predict-output",
        "prompt": "The user clicks the button 3 times. What was the LAST log?",
        "code": "let count = 0;\nbtn.addEventListener('click', () => {\n  count++;\n  console.log(count);\n});",
        "options": [
          "3",
          "1",
          "0",
          "undefined"
        ],
        "answerIndex": 0,
        "runButton": true,
        "explanation": "Every click re-runs the handler, and count persists in the closure — 1, then 2, then 3."
      },
      {
        "kind": "quiz",
        "prompt": "Event delegation means…",
        "options": [
          "One listener on a parent handles events from its children",
          "Every element needs its own listener",
          "Using no listeners at all",
          "Forwarding events to the server"
        ],
        "answerIndex": 0,
        "explanation": "Listen on the  and check which  was clicked — one listener for a thousand items."
      },
      {
        "kind": "quiz",
        "prompt": "The 'submit' event fires on…",
        "options": [
          "A form when it's submitted",
          "Any click anywhere",
          "Page load",
          "Every key press"
        ],
        "answerIndex": 0,
        "explanation": "Forms fire submit (on Enter too!). Buttons fire click. Pick the right event for the job."
      }
    ]
  },
  {
    "id": "u8-l5",
    "unit": 8,
    "title": "Frontend ↔ Backend",
    "type": "learn",
    "xpReward": 10,
    "mode": "console",
    "hook": "The frontend never touches the database — it asks YOUR server via fetch. The server holds the secrets, checks permissions, and returns JSON. fetch + async/await + JSON is the bridge.",
    "exercises": [
      {
        "kind": "quiz",
        "prompt": "How does the frontend get data from a backend?",
        "options": [
          "An HTTP request like fetch",
          "Reading the database directly",
          "Importing SQL files",
          "Using CSS"
        ],
        "answerIndex": 0,
        "explanation": "The browser can only speak HTTP to your API. The database stays locked behind the server."
      },
      {
        "kind": "fill-blank",
        "prompt": "Parse the todos from the response.",
        "codeTemplate": "const res = await fetch('/api/todos');\nconst todos = await res.{{1}}();",
        "blanks": [
          {
            "id": "1",
            "options": [
              "json",
              "parse",
              "data",
              "text"
            ],
            "answerIndex": 0
          }
        ],
        "explanation": "res.json() again — fetch gives a Response, and the body needs parsing."
      },
      {
        "kind": "quiz",
        "prompt": "Why can't the frontend query the database directly?",
        "options": [
          "Security — credentials and permissions must stay server-side",
          "It's slower",
          "Databases render HTML",
          "CSS forbids it"
        ],
        "answerIndex": 0,
        "explanation": "Anything in the browser is public. DB credentials in frontend code = handing strangers the keys."
      },
      {
        "kind": "predict-output",
        "prompt": "What does JSON.stringify do in this code?",
        "code": "fetch('/api/login', {\n  method: 'POST',\n  headers: { 'Content-Type': 'application/json' },\n  body: JSON.stringify({ user: 'ada' })\n});",
        "options": [
          "Turns the object into a JSON string",
          "Parses the response",
          "Sets the headers",
          "Encrypts the body"
        ],
        "answerIndex": 0,
        "runButton": true,
        "explanation": "The body must be a string to travel over HTTP. The server parses it back into an object."
      },
      {
        "kind": "quiz",
        "prompt": "CORS issues appear when…",
        "options": [
          "Frontend and backend are on different origins",
          "You use CSS",
          "The database is SQL",
          "fetch is async"
        ],
        "answerIndex": 0,
        "explanation": "Cross-Origin Resource Sharing: the server must allow the frontend's origin (Access-Control-Allow-Origin), or use a same-origin proxy."
      },
      {
        "kind": "write-code",
        "prompt": "Integration drill: build the fetch OPTIONS for a JSON POST of `data`, then log `options.method` and `options.body`.",
        "template": "vanilla",
        "starterFiles": {
          "/index.js": {
            "code": "const data = { user: 'ada' }\n"
          },
          "/index.html": {
            "code": "<!doctype html><html><body><main><h1>Code lab</h1><p>Run the checks when your solution is ready.</p></main><script src=\"/index.js\"></script></body></html>",
            "readOnly": true
          }
        },
        "solutionFiles": {
          "/index.js": {
            "code": "const data = { user: 'ada' };\nconst options = {\n  method: 'POST',\n  headers: { 'Content-Type': 'application/json' },\n  body: JSON.stringify(data)\n};\nconsole.log(options.method);\nconsole.log(options.body);"
          },
          "/index.html": {
            "code": "<!doctype html><html><body><main><h1>Code lab</h1><p>Run the checks when your solution is ready.</p></main><script src=\"/index.js\"></script></body></html>",
            "readOnly": true
          }
        },
        "checks": [
          {
            "type": "console",
            "matcher": "regex",
            "value": "POST",
            "label": "Output includes \"POST\""
          },
          {
            "type": "console",
            "matcher": "regex",
            "value": "\\{\"user\":\"ada\"\\}",
            "label": "Output includes \"{\\\"user\\\":\\\"ada\\\"}\""
          }
        ],
        "hints": [
          "Integration drill: build the fetch OPTIONS for a JSON POST of `data`, then log `options.method` and `options.body`.",
          "Work through the requirement one statement at a time, then use the console to inspect the result.",
          "const data = { user: 'ada' };\nconst options = {\n  method: 'POST',\n  headers: { 'Content-Type': 'application/json' },\n  body: JSON.stringify(data)\n};\nconsole.log(options.method);\nconsole.log(options.body);"
        ],
        "mode": "console",
        "explanation": "Three parts every JSON POST needs: method 'POST', the Content-Type header, and a stringified body."
      }
    ]
  },
  {
    "id": "u8-l6",
    "unit": 8,
    "title": "Capstone: Mini Full-Stack App",
    "type": "learn",
    "xpReward": 10,
    "mode": "console",
    "hook": "Time to think like an architect: browser renders UI and calls your API; Express routes handle logic; the database stores truth. Follow a request's journey end to end — that's full-stack thinking.",
    "exercises": [
      {
        "kind": "quiz",
        "prompt": "An app needs data shared across ALL users, stored permanently. Where does it live?",
        "options": [
          "A database on the server",
          "localStorage",
          "A JavaScript variable",
          "A CSS file"
        ],
        "answerIndex": 0,
        "explanation": "Browser storage is per-device and erasable; variables vanish on refresh. The database is the single source of truth."
      },
      {
        "kind": "predict-output",
        "prompt": "In this flow, where is the data stored permanently?",
        "code": "// the full journey\nfetch('/api/todos')\n  .then(r => r.json())\n  .then(render);",
        "options": [
          "The database",
          "The fetch call",
          "The .then()",
          "render()"
        ],
        "answerIndex": 0,
        "runButton": true,
        "explanation": "fetch only CARRIES data; render only DISPLAYS it. The database on the server holds the real thing."
      },
      {
        "kind": "fill-blank",
        "prompt": "Complete the endpoint that reads all todos from the database.",
        "codeTemplate": "app.get('/api/todos', async (req, res) => {\n  const todos = await db.todo.{{1}}();\n  res.json(todos);\n})",
        "blanks": [
          {
            "id": "1",
            "options": [
              "findMany",
              "SELECT *",
              "getAll()",
              "list()"
            ],
            "answerIndex": 0
          }
        ],
        "explanation": "Prisma-style: findMany reads all rows. The async handler awaits the DB, then res.json ships the results."
      },
      {
        "kind": "quiz",
        "prompt": "After the frontend receives todos, it usually…",
        "options": [
          "Renders them into the DOM",
          "Restarts the server",
          "Deletes the database",
          "Compiles CSS"
        ],
        "answerIndex": 0,
        "explanation": "The loop you now know: fetch → json → map/forEach → createElement/textContent → the user sees data."
      },
      {
        "kind": "write-code",
        "prompt": "Final challenge: write an async function `loadTodos()` that fetches `'/api/todos'` (fetch is already mocked for you), parses JSON, and returns it. The test checks the result.",
        "template": "vanilla",
        "starterFiles": {
          "/index.js": {
            "code": "// async function loadTodos() ...\n"
          },
          "/index.html": {
            "code": "<!doctype html><html><body><main><h1>Code lab</h1><p>Run the checks when your solution is ready.</p></main><script src=\"/index.js\"></script></body></html>",
            "readOnly": true
          }
        },
        "solutionFiles": {
          "/index.js": {
            "code": "async function loadTodos() {\n  const res = await fetch('/api/todos');\n  return res.json();\n}"
          },
          "/index.html": {
            "code": "<!doctype html><html><body><main><h1>Code lab</h1><p>Run the checks when your solution is ready.</p></main><script src=\"/index.js\"></script></body></html>",
            "readOnly": true
          }
        },
        "checks": [
          {
            "type": "test",
            "code": ";loadTodos().then(function(t){console.log(t&&t.ok===true?'PASS':'FAIL')}).catch(function(){console.log('FAIL')})",
            "matcher": "regex",
            "value": "PASS",
            "label": "Hidden behavior tests pass"
          }
        ],
        "hints": [
          "Final challenge: write an async function `loadTodos()` that fetches `'/api/todos'` (fetch is already mocked for you), parses JSON, and returns it. The test checks the result.",
          "Work through the requirement one statement at a time, then use the console to inspect the result.",
          "async function loadTodos() {\n  const res = await fetch('/api/todos');\n  return res.json();\n}"
        ],
        "mode": "console",
        "explanation": "Two lines. Fetch, await, parse, return — the single most common pattern in all of frontend development. You just wrote a real API client."
      },
      {
        "kind": "quiz",
        "prompt": "Last one — /api/admin must be protected. What actually secures it?",
        "options": [
          "Server middleware that verifies the token",
          "Hiding the button in CSS",
          "display: none",
          "A hard-to-guess URL"
        ],
        "answerIndex": 0,
        "explanation": "Client-side hiding is theater — anyone can send the request with curl. Only server-side checks enforce security. And with that, you're thinking full-stack."
      }
    ]
  },
  {
    "id": "u9-l1",
    "unit": 9,
    "title": "Git: Save Points & History",
    "type": "learn",
    "xpReward": 10,
    "mode": "console",
    "hook": "Git tracks changes on your machine. A commit is a named snapshot; stage only the changes you intend to include. Small, focused commits make history easier to understand and undo.",
    "exercises": [
      {
        "kind": "quiz",
        "prompt": "What does `git status` show?",
        "options": [
          "Changed, staged, and untracked files",
          "The remote website",
          "All project bugs",
          "The latest deployment"
        ],
        "answerIndex": 0,
        "explanation": "Use status often: it tells you what Git sees and what will go into the next commit."
      },
      {
        "kind": "fill-blank",
        "prompt": "Stage only app.js for the next commit.",
        "codeTemplate": "git {{1}} app.js",
        "blanks": [
          {
            "id": "1",
            "options": [
              "add",
              "commit",
              "push",
              "merge"
            ],
            "answerIndex": 0
          }
        ],
        "explanation": "git add stages a chosen file. git add . stages everything, which can accidentally include generated files or secrets."
      },
      {
        "kind": "quiz",
        "prompt": "What is a commit?",
        "options": [
          "A snapshot of staged changes with a message",
          "A copy of GitHub",
          "A temporary branch",
          "A code review"
        ],
        "answerIndex": 0,
        "explanation": "A commit records a snapshot and its parent in local history. Write a message that explains the change."
      },
      {
        "kind": "predict-output",
        "prompt": "After a successful commit, what should status generally report for app.js?",
        "code": "git add app.js\ngit commit -m \"Handle empty search\"\ngit status",
        "options": [
          "No uncommitted changes",
          "It was deleted",
          "It was pushed to GitHub",
          "It is still staged"
        ],
        "answerIndex": 0,
        "runButton": true,
        "explanation": "Commit saves the staged snapshot locally. It does NOT send it to GitHub."
      },
      {
        "kind": "quiz",
        "prompt": "Which file should usually be excluded with .gitignore?",
        "options": [
          "node_modules/",
          "src/app.js",
          "README.md",
          "package.json"
        ],
        "answerIndex": 0,
        "explanation": "node_modules is reproducible from the package manifest and can be huge. Ignore generated files, but commit the manifest and lockfile."
      }
    ]
  },
  {
    "id": "u9-l2",
    "unit": 9,
    "title": "Branches, Remotes & Pull Requests",
    "type": "learn",
    "xpReward": 10,
    "mode": "console",
    "hook": "A branch lets you work on a change separately. Push sends commits to a remote; a pull request asks teammates to review and merge that work. Resolve conflicts by understanding both edits, not blindly deleting markers.",
    "exercises": [
      {
        "kind": "fill-blank",
        "prompt": "Create and switch to a branch called fix/search.",
        "codeTemplate": "git {{1}} -b fix/search",
        "blanks": [
          {
            "id": "1",
            "options": [
              "switch",
              "push",
              "commit",
              "fetch"
            ],
            "answerIndex": 0
          }
        ],
        "explanation": "git switch -c (or git checkout -b) creates a branch and switches to it."
      },
      {
        "kind": "quiz",
        "prompt": "What does `git push` do?",
        "options": [
          "Sends local commits to a remote repository",
          "Downloads the latest remote changes",
          "Creates a commit",
          "Opens a pull request"
        ],
        "answerIndex": 0,
        "explanation": "Push publishes commits to a configured remote. Fetch/pull bring remote changes into your local repository."
      },
      {
        "kind": "quiz",
        "prompt": "A pull request is primarily for…",
        "options": [
          "Reviewing and proposing changes before merging",
          "Saving a local snapshot",
          "Installing dependencies",
          "Deploying automatically in every project"
        ],
        "answerIndex": 0,
        "explanation": "A PR gives collaborators a place to discuss code, review diffs, and run checks before merging."
      },
      {
        "kind": "quiz",
        "prompt": "You find conflict markers in a file after a merge. What should you do?",
        "options": [
          "Choose or combine the intended changes, remove markers, then test",
          "Delete the whole file",
          "Commit the markers unchanged",
          "Run git push --force"
        ],
        "answerIndex": 0,
        "explanation": "Conflict markers are not valid final code. Understand both sides, edit the intended result, then run tests before committing."
      },
      {
        "kind": "predict-output",
        "prompt": "Where does the new commit exist after these commands succeed?",
        "code": "git add src/search.js\ngit commit -m \"Fix search\"\ngit push -u origin fix/search",
        "options": [
          "Locally and on the origin remote",
          "Only in the browser",
          "Only in the staging area",
          "It has already been merged"
        ],
        "answerIndex": 0,
        "runButton": true,
        "explanation": "The commit is saved locally, then pushed to origin. A PR/merge is a separate collaboration step."
      }
    ]
  },
  {
    "id": "u10-l1",
    "unit": 10,
    "title": "Read Errors & Stack Traces",
    "type": "learn",
    "xpReward": 10,
    "mode": "console",
    "hook": "Start with the exact error message, then find the first stack-trace frame that points to your own code. Reproduce the smallest failing case, inspect the values at that point, and change one thing at a time.",
    "exercises": [
      {
        "kind": "quiz",
        "prompt": "A stack trace lists library frames followed by `src/cart.js:28`. Which is usually the best first place to inspect?",
        "options": [
          "Your own file at src/cart.js:28",
          "The last library frame",
          "A random file",
          "The browser's CSS panel"
        ],
        "answerIndex": 0,
        "explanation": "The first relevant frame in your code is often where the bad value was used. Trace backward from there to find where it came from."
      },
      {
        "kind": "quiz",
        "prompt": "What does `TypeError: Cannot read properties of undefined` usually tell you?",
        "options": [
          "A value was undefined when code tried to access a property",
          "The server is always offline",
          "A CSS selector is invalid",
          "The database is corrupt"
        ],
        "answerIndex": 0,
        "explanation": "Inspect the variable immediately before the property access. Then trace why that value was missing."
      },
      {
        "kind": "predict-output",
        "prompt": "Which value is missing when this throws?",
        "code": "function total(cart) {\n  return cart.items.length;\n}\nconsole.log(total({}));",
        "options": [
          "items",
          "total",
          "console",
          "length"
        ],
        "answerIndex": 0,
        "runButton": true,
        "explanation": "The object exists, but it has no items property. Check assumptions at boundaries and handle missing data deliberately."
      },
      {
        "kind": "quiz",
        "prompt": "What makes a useful minimal reproduction?",
        "options": [
          "The smallest input and steps that still trigger the error",
          "A screenshot with no steps",
          "The whole codebase copied into a message",
          "A guess about the cause"
        ],
        "answerIndex": 0,
        "explanation": "Removing unrelated parts narrows the cause and makes debugging, searching, and asking for help much more effective."
      },
      {
        "kind": "quiz",
        "prompt": "A bug appears after changing one function. A good next step is…",
        "options": [
          "Set a breakpoint and inspect inputs and the failing line",
          "Rewrite the whole app",
          "Hide the error",
          "Add random console logs everywhere"
        ],
        "answerIndex": 0,
        "explanation": "A targeted breakpoint shows the actual runtime values and control flow at the point of failure."
      }
    ]
  },
  {
    "id": "u10-l2",
    "unit": 10,
    "title": "Find Answers in Docs",
    "type": "learn",
    "xpReward": 10,
    "mode": "console",
    "hook": "Use official documentation to verify APIs and version-specific behavior. Search the exact error text, identify your runtime or library version, and compare examples against the docs rather than pasting a fix you don't understand.",
    "exercises": [
      {
        "kind": "quiz",
        "prompt": "Before applying an online fix for a library API, check…",
        "options": [
          "The docs for the version your project uses",
          "The author's profile picture",
          "Whether the snippet is shortest",
          "Only the page title"
        ],
        "answerIndex": 0,
        "explanation": "APIs change. Check package.json/lockfile and use docs or migration notes for that installed version."
      },
      {
        "kind": "quiz",
        "prompt": "Which search query is usually most useful for a precise error?",
        "options": [
          "The exact error text plus the library/runtime name",
          "'My code is broken'",
          "The project name only",
          "A search for all programming tips"
        ],
        "answerIndex": 0,
        "explanation": "Exact wording plus context cuts noise. Remove private data before sharing logs or searching publicly."
      },
      {
        "kind": "quiz",
        "prompt": "Why should you understand a suggested fix before using it?",
        "options": [
          "It may hide the symptom, weaken safety, or not match your case",
          "Understanding code slows computers",
          "Every online answer is correct",
          "Docs are only for beginners"
        ],
        "answerIndex": 0,
        "explanation": "Validate the cause and expected behavior. A workaround that suppresses an error can create a harder bug."
      },
      {
        "kind": "fill-blank",
        "prompt": "Print the value of result before the failing property access.",
        "codeTemplate": "const result = getResult();\nconsole.{{1}}(result);\nreturn result.name;",
        "blanks": [
          {
            "id": "1",
            "options": [
              "log",
              "read",
              "write",
              "traceAll"
            ],
            "answerIndex": 0
          }
        ],
        "explanation": "A targeted console.log can confirm a hypothesis. Remove or appropriately route debugging output before shipping."
      },
      {
        "kind": "quiz",
        "prompt": "A reliable debugging loop is…",
        "options": [
          "Reproduce, inspect evidence, form a hypothesis, change, verify",
          "Guess, rewrite, deploy",
          "Ignore, restart, hope",
          "Search, paste, commit"
        ],
        "answerIndex": 0,
        "explanation": "A repeatable loop keeps evidence connected to the fix and ensures the original failure is actually resolved."
      }
    ]
  },
  {
    "id": "u11-l1",
    "unit": 11,
    "title": "Components, JSX & Props",
    "type": "learn",
    "xpReward": 10,
    "mode": "console",
    "hook": "React components are functions that describe UI. JSX looks like HTML but is JavaScript syntax; props pass data in. Keep components focused and render lists with stable keys.",
    "exercises": [
      {
        "kind": "quiz",
        "prompt": "A React component is commonly…",
        "options": [
          "A function that returns UI",
          "A database table",
          "A CSS selector",
          "An HTTP method"
        ],
        "answerIndex": 0,
        "explanation": "A function component receives props and returns React elements (often written with JSX)."
      },
      {
        "kind": "fill-blank",
        "prompt": "Pass the title value to the Heading component.",
        "codeTemplate": "<Heading {{1}}={title} />",
        "blanks": [
          {
            "id": "1",
            "options": [
              "text",
              "class",
              "key",
              "state"
            ],
            "answerIndex": 0
          }
        ],
        "explanation": "Props are named inputs: Heading receives a prop called text with the value of title."
      },
      {
        "kind": "quiz",
        "prompt": "In JSX, a JavaScript expression is embedded with…",
        "options": [
          "Curly braces: {value}",
          "Square brackets: [value]",
          "A dollar sign: $value",
          "HTML comments"
        ],
        "answerIndex": 0,
        "explanation": "JSX uses curly braces to evaluate JavaScript expressions inside markup."
      },
      {
        "kind": "quiz",
        "prompt": "Why does React ask for a key when rendering an array of elements?",
        "options": [
          "To identify items consistently across renders",
          "To encrypt each item",
          "To set a CSS class",
          "To sort the array"
        ],
        "answerIndex": 0,
        "explanation": "Stable keys help React match items when a list changes. Prefer a persistent item ID, not the array index when order can change."
      },
      {
        "kind": "quiz",
        "prompt": "Which is the better component design?",
        "options": [
          "Small components with clear props and one responsibility",
          "One component for the entire application",
          "Components that mutate global DOM directly",
          "A component per CSS property"
        ],
        "answerIndex": 0,
        "explanation": "Composing focused components makes UI easier to reuse, test, and change."
      }
    ]
  },
  {
    "id": "u11-l2",
    "unit": 11,
    "title": "State, Events & Effects",
    "type": "learn",
    "xpReward": 10,
    "mode": "console",
    "hook": "State represents values that change over time; update it with the setter from useState instead of mutating it. Effects synchronize with external systems, and should clean up subscriptions or timers when needed.",
    "exercises": [
      {
        "kind": "quiz",
        "prompt": "When a React state value changes through its setter, React…",
        "options": [
          "Schedules a render using the new state",
          "Edits the source file",
          "Reloads the whole browser by definition",
          "Writes directly to the database"
        ],
        "answerIndex": 0,
        "explanation": "State updates tell React to render the component again. Mutating an object or array in place can prevent the change from being noticed."
      },
      {
        "kind": "fill-blank",
        "prompt": "Update count by one using its state setter.",
        "codeTemplate": "setCount(count => count + {{1}});",
        "blanks": [
          {
            "id": "1",
            "options": [
              "1",
              "count",
              "setCount",
              "true"
            ],
            "answerIndex": 0
          }
        ],
        "explanation": "The updater form receives the latest state, which is especially useful when the next value depends on the previous one."
      },
      {
        "kind": "quiz",
        "prompt": "A useEffect cleanup function is useful for…",
        "options": [
          "Unsubscribing or clearing a timer when the effect is replaced or removed",
          "Changing props",
          "Rendering JSX",
          "Validating TypeScript"
        ],
        "answerIndex": 0,
        "explanation": "Clean up subscriptions, event listeners, and timers to avoid stale work and resource leaks."
      },
      {
        "kind": "quiz",
        "prompt": "For a form input that React state controls, the usual pattern is…",
        "options": [
          "value plus an onChange handler that updates state",
          "Read its text only after deployment",
          "Use a global variable",
          "Put the value in a CSS rule"
        ],
        "answerIndex": 0,
        "explanation": "A controlled input displays state and updates it in onChange, giving the app one clear source of truth."
      },
      {
        "kind": "quiz",
        "prompt": "While a request is in progress, a data-fetching UI should usually…",
        "options": [
          "Represent loading, success, and error states",
          "Show stale success for every result",
          "Disable all error handling",
          "Assume the request always finishes"
        ],
        "answerIndex": 0,
        "explanation": "Explicit states let users understand whether data is loading, available, or failed and can retry."
      }
    ]
  },
  {
    "id": "u12-l1",
    "unit": 12,
    "title": "Types & Narrowing",
    "type": "learn",
    "xpReward": 10,
    "mode": "console",
    "hook": "TypeScript checks JavaScript before it runs. Add types where they clarify contracts; let inference handle obvious local values. Union types model alternatives, and narrowing proves which case you have.",
    "exercises": [
      {
        "kind": "quiz",
        "prompt": "What does a TypeScript type error mean?",
        "options": [
          "The checker found a mismatch before runtime; it does not prove the program is bug-free",
          "The program can never run",
          "The browser failed to load CSS",
          "The database rejected a query"
        ],
        "answerIndex": 0,
        "explanation": "TypeScript catches many mistakes at development/build time, but runtime validation and tests are still needed."
      },
      {
        "kind": "fill-blank",
        "prompt": "Give age the number type.",
        "codeTemplate": "let age: {{1}} = 20;",
        "blanks": [
          {
            "id": "1",
            "options": [
              "number",
              "string",
              "integer",
              "NumberOnly"
            ],
            "answerIndex": 0
          }
        ],
        "explanation": "number is the TypeScript primitive type for numeric values."
      },
      {
        "kind": "quiz",
        "prompt": "What is the type of `string | null`?",
        "options": [
          "A union that can be a string or null",
          "A string that cannot be empty",
          "An array",
          "An unknown string"
        ],
        "answerIndex": 0,
        "explanation": "The vertical bar combines possible types. Check for null before treating the value as a string."
      },
      {
        "kind": "quiz",
        "prompt": "How should code safely use a value typed `string | undefined`?",
        "options": [
          "Check that it exists before using string-only operations",
          "Cast it to any",
          "Assume it always exists",
          "Disable type checking"
        ],
        "answerIndex": 0,
        "explanation": "A guard such as if (value !== undefined) narrows the type inside the branch."
      },
      {
        "kind": "quiz",
        "prompt": "Why avoid using `any` everywhere?",
        "options": [
          "It disables useful checking and lets mistakes pass unnoticed",
          "It makes every function asynchronous",
          "It is slower than all other types",
          "It only works for numbers"
        ],
        "answerIndex": 0,
        "explanation": "Prefer a specific type or unknown at untrusted boundaries, then validate/narrow it."
      }
    ]
  },
  {
    "id": "u12-l2",
    "unit": 12,
    "title": "Typed Props & API Boundaries",
    "type": "learn",
    "xpReward": 10,
    "mode": "console",
    "hook": "Give components explicit prop contracts when useful. Treat network JSON as untrusted: a TypeScript annotation cannot validate data at runtime, so check the response and parse/validate its shape.",
    "exercises": [
      {
        "kind": "quiz",
        "prompt": "What does a TypeScript interface for React props describe?",
        "options": [
          "The shape of values a component accepts",
          "The component's CSS",
          "A database migration",
          "An HTTP response automatically"
        ],
        "answerIndex": 0,
        "explanation": "A type or interface documents and checks the component contract during development."
      },
      {
        "kind": "fill-blank",
        "prompt": "Complete the prop type for an onClick callback with no arguments.",
        "codeTemplate": "type Props = { onSave: {{1}} };",
        "blanks": [
          {
            "id": "1",
            "options": [
              "() => void",
              "string",
              "boolean",
              "void()"
            ],
            "answerIndex": 0
          }
        ],
        "explanation": "() => void is a function type that takes no arguments and returns no meaningful value."
      },
      {
        "kind": "quiz",
        "prompt": "Does `const user: User = await response.json()` validate the server response at runtime?",
        "options": [
          "No — the annotation is erased; runtime data must still be checked",
          "Yes, it validates every field",
          "Only in production",
          "Only if User is an interface"
        ],
        "answerIndex": 0,
        "explanation": "TypeScript types do not exist at runtime. Validate external data with explicit checks or a runtime schema parser."
      },
      {
        "kind": "quiz",
        "prompt": "When should you use `unknown` rather than `any` for untrusted input?",
        "options": [
          "When you want to require checks before using the value",
          "Never; unknown disables checking",
          "Only for CSS",
          "When you want to skip all validation"
        ],
        "answerIndex": 0,
        "explanation": "unknown makes you narrow the value before using it, preserving a safety boundary."
      },
      {
        "kind": "quiz",
        "prompt": "What is a useful outcome of typing a component's props?",
        "options": [
          "Call sites get feedback when required data is missing or has the wrong type",
          "The component automatically gets deployed",
          "The browser validates API responses",
          "The component no longer needs tests"
        ],
        "answerIndex": 0,
        "explanation": "Types improve editor feedback and catch contract mistakes, alongside runtime checks and tests."
      }
    ]
  },
  {
    "id": "u13-l1",
    "unit": 13,
    "title": "PostgreSQL & Relational Design",
    "type": "learn",
    "xpReward": 10,
    "mode": "console",
    "hook": "PostgreSQL is a server database that stores structured data in tables. Use primary keys to identify rows, foreign keys to represent relationships, and constraints to protect data integrity.",
    "exercises": [
      {
        "kind": "quiz",
        "prompt": "A relational database stores data primarily in…",
        "options": [
          "Tables of rows and columns connected by relationships",
          "Browser components",
          "Git branches",
          "CSS rules"
        ],
        "answerIndex": 0,
        "explanation": "PostgreSQL tables hold structured rows; SQL queries read and change those rows."
      },
      {
        "kind": "quiz",
        "prompt": "What is a primary key?",
        "options": [
          "A column or set of columns that uniquely identifies a row",
          "A password for the database",
          "A query cache",
          "A table description"
        ],
        "answerIndex": 0,
        "explanation": "A primary key is unique and not null, giving each row a reliable identity."
      },
      {
        "kind": "fill-blank",
        "prompt": "Select all columns from the users table.",
        "codeTemplate": "SELECT {{1}} FROM users;",
        "blanks": [
          {
            "id": "1",
            "options": [
              "*",
              "all",
              "users",
              "rows"
            ],
            "answerIndex": 0
          }
        ],
        "explanation": "SELECT * returns all columns. In production queries, explicitly choosing needed columns is often clearer and more efficient."
      },
      {
        "kind": "quiz",
        "prompt": "A foreign key from orders.user_id to users.id ensures…",
        "options": [
          "Each referenced user exists",
          "Passwords are encrypted",
          "Orders are sorted",
          "The query runs only once"
        ],
        "answerIndex": 0,
        "explanation": "A foreign key enforces a relationship at the database level and prevents references to missing rows."
      },
      {
        "kind": "quiz",
        "prompt": "Why wrap related database updates in a transaction?",
        "options": [
          "So they commit together or roll back together",
          "To make SQL into TypeScript",
          "To expose credentials in the browser",
          "To skip constraints"
        ],
        "answerIndex": 0,
        "explanation": "Transactions protect consistency when one logical operation needs multiple database changes."
      }
    ]
  },
  {
    "id": "u13-l2",
    "unit": 13,
    "title": "ORMs, Prisma & Migrations",
    "type": "learn",
    "xpReward": 10,
    "mode": "console",
    "hook": "An ORM maps application objects to database operations, but SQL concepts still matter. Define the schema, create reviewed migrations, and use parameterized ORM methods rather than building queries by concatenating user input.",
    "exercises": [
      {
        "kind": "quiz",
        "prompt": "What does an ORM do?",
        "options": [
          "Maps application code to database queries and records",
          "Hosts the database in the browser",
          "Replaces all data modeling",
          "Automatically makes every query fast"
        ],
        "answerIndex": 0,
        "explanation": "An ORM can improve developer workflow, but you still need to understand schema design, queries, and transactions."
      },
      {
        "kind": "fill-blank",
        "prompt": "Use Prisma to retrieve users whose email matches email.",
        "codeTemplate": "const user = await prisma.user.{{1}}({\n  where: { email }\n});",
        "blanks": [
          {
            "id": "1",
            "options": [
              "findUnique",
              "findHTML",
              "getURL",
              "selectText"
            ],
            "answerIndex": 0
          }
        ],
        "explanation": "findUnique is appropriate when email is declared unique in the Prisma schema."
      },
      {
        "kind": "quiz",
        "prompt": "What is a database migration?",
        "options": [
          "A versioned change to database schema or data",
          "A React component",
          "A GitHub issue",
          "A password hash"
        ],
        "answerIndex": 0,
        "explanation": "Migrations let teams apply schema changes consistently across development, test, and production databases."
      },
      {
        "kind": "quiz",
        "prompt": "Why review a migration before deploying it?",
        "options": [
          "It may lock, rewrite, or remove production data and needs a safe rollout",
          "Migrations only change local CSS",
          "It is always reversible automatically",
          "It replaces backups"
        ],
        "answerIndex": 0,
        "explanation": "Understand data impact, compatibility, runtime, and rollback options before applying production schema changes."
      },
      {
        "kind": "quiz",
        "prompt": "Where should a PostgreSQL connection string with credentials live?",
        "options": [
          "In server-side environment configuration, not browser code or Git",
          "In a public React constant",
          "In a URL shared in chat",
          "In a committed .env file"
        ],
        "answerIndex": 0,
        "explanation": "Treat connection strings as secrets. Keep them out of source control and frontend bundles."
      }
    ]
  },
  {
    "id": "u14-l1",
    "unit": 14,
    "title": "Registration & Password Storage",
    "type": "learn",
    "xpReward": 10,
    "mode": "console",
    "hook": "A real registration flow validates input on the server, normalizes identifiers consistently, hashes passwords with a dedicated slow password-hashing function, and handles duplicate accounts without trusting client-side checks.",
    "exercises": [
      {
        "kind": "quiz",
        "prompt": "What should registration store instead of the user's password?",
        "options": [
          "A password hash from a password-hashing function such as Argon2id or bcrypt",
          "A reversible Base64 string",
          "The password in plain text",
          "A browser-generated token only"
        ],
        "answerIndex": 0,
        "explanation": "Use a purpose-built password hash with safe parameters. Never invent your own password storage scheme."
      },
      {
        "kind": "predict-output",
        "prompt": "Which value is persisted as passwordHash?",
        "code": "const hash = await argon2.hash(password);\nawait db.user.create({ data: { email, passwordHash: hash } });",
        "options": [
          "The derived hash, not the original password",
          "The email address",
          "A JWT",
          "The plain password"
        ],
        "answerIndex": 0,
        "runButton": true,
        "explanation": "The password is transformed by the password-hashing function; the stored hash is later used to verify a login attempt."
      },
      {
        "kind": "quiz",
        "prompt": "Where must registration validation happen?",
        "options": [
          "On the server, even if the UI also validates",
          "Only in the browser",
          "Only in CSS",
          "After saving the password"
        ],
        "answerIndex": 0,
        "explanation": "Clients can be bypassed. The server validates every request before changing data."
      },
      {
        "kind": "quiz",
        "prompt": "A user submits an email that already exists. The server should…",
        "options": [
          "Handle the unique constraint and return a deliberate response",
          "Create a second account with the same unique email",
          "Crash without logging",
          "Return the database password"
        ],
        "answerIndex": 0,
        "explanation": "Use a database uniqueness constraint as the final guard and map the conflict to a safe, intentional response."
      },
      {
        "kind": "quiz",
        "prompt": "Why use a password-hashing algorithm designed for passwords?",
        "options": [
          "It is intentionally costly to slow offline guessing",
          "It makes passwords reversible",
          "It removes the need for HTTPS",
          "It guarantees accounts cannot be stolen"
        ],
        "answerIndex": 0,
        "explanation": "Password hashes are not encryption. A deliberately slow hash raises the cost of guessing if hashes are exposed."
      }
    ]
  },
  {
    "id": "u14-l2",
    "unit": 14,
    "title": "Login, Sessions & Authorization",
    "type": "learn",
    "xpReward": 10,
    "mode": "console",
    "hook": "After verifying a password hash, create a server-managed session or a carefully designed token. For browser sessions, secure HttpOnly cookies reduce script access; authorization checks must protect every sensitive server route.",
    "exercises": [
      {
        "kind": "quiz",
        "prompt": "During login, how should the server compare the submitted password?",
        "options": [
          "Use the password-hash library's verify/compare function",
          "Compare it to a plaintext database column",
          "Decode the stored hash",
          "Trust a client-side success flag"
        ],
        "answerIndex": 0,
        "explanation": "Password hashes are one-way; use the library's verification function to check a candidate password."
      },
      {
        "kind": "quiz",
        "prompt": "What does the HttpOnly cookie flag do?",
        "options": [
          "Prevents JavaScript from reading the cookie through document.cookie",
          "Encrypts the database",
          "Makes the cookie public",
          "Checks the user's role"
        ],
        "answerIndex": 0,
        "explanation": "HttpOnly reduces exposure to script-based theft. Also use Secure over HTTPS and an appropriate SameSite policy."
      },
      {
        "kind": "fill-blank",
        "prompt": "Mark an authentication cookie as inaccessible to JavaScript.",
        "codeTemplate": "res.cookie('session', token, {\n  httpOnly: {{1}},\n  secure: true,\n  sameSite: 'lax'\n});",
        "blanks": [
          {
            "id": "1",
            "options": [
              "true",
              "false",
              "'public'",
              "null"
            ],
            "answerIndex": 0
          }
        ],
        "explanation": "httpOnly: true prevents client-side scripts from reading the cookie. Cookie settings should match the app's deployment and threat model."
      },
      {
        "kind": "quiz",
        "prompt": "Authentication answers 'who are you?'; authorization answers…",
        "options": [
          "'What are you allowed to do?'",
          "'What is your password?'",
          "'Which CSS do you use?'",
          "'Where is the database?'"
        ],
        "answerIndex": 0,
        "explanation": "A valid login does not automatically grant every permission. Check ownership and role at each protected operation."
      },
      {
        "kind": "quiz",
        "prompt": "Where should the authorization check for DELETE /api/users/42 run?",
        "options": [
          "On the server before deleting, checking identity and permission",
          "Only when hiding the delete button",
          "In a CSS media query",
          "In the browser's localStorage"
        ],
        "answerIndex": 0,
        "explanation": "The server is the enforcement point. Users can call the API directly, so UI restrictions are not access control."
      }
    ]
  },
  {
    "id": "u15-l1",
    "unit": 15,
    "title": "Test the Behavior",
    "type": "learn",
    "xpReward": 10,
    "mode": "console",
    "hook": "Tests turn expectations into repeatable checks. Unit tests isolate small logic; integration tests exercise boundaries such as HTTP routes and a test database. Assert behavior users rely on, not private implementation details.",
    "exercises": [
      {
        "kind": "quiz",
        "prompt": "A unit test is best suited to…",
        "options": [
          "Checking a small function's behavior in isolation",
          "Proving the entire production system works",
          "Replacing code review",
          "Deploying a database"
        ],
        "answerIndex": 0,
        "explanation": "Unit tests are fast and focused. Integration and end-to-end tests cover interactions across components."
      },
      {
        "kind": "fill-blank",
        "prompt": "Assert that add(2, 3) returns 5 with a Vitest-style matcher.",
        "codeTemplate": "expect(add(2, 3)).to{{1}}(5);",
        "blanks": [
          {
            "id": "1",
            "options": [
              "Be",
              "Equal",
              "MatchExactly",
              "Have"
            ],
            "answerIndex": 0
          }
        ],
        "explanation": "toBe checks the expected primitive value in Vitest/Jest-style assertions."
      },
      {
        "kind": "quiz",
        "prompt": "A route writes to a database. Which test gives confidence about the route and persistence together?",
        "options": [
          "An integration test against an isolated test database",
          "A CSS snapshot only",
          "A test that mocks every layer",
          "No test because the ORM is typed"
        ],
        "answerIndex": 0,
        "explanation": "A test database exercises real query and route behavior without touching production data."
      },
      {
        "kind": "quiz",
        "prompt": "When is a mock useful?",
        "options": [
          "When isolating a dependency or simulating a controlled failure",
          "To prove the real database schema works",
          "As a replacement for every integration test",
          "To hide a failing assertion"
        ],
        "answerIndex": 0,
        "explanation": "Mocks help control external boundaries, but keep tests with real integrations where those interactions matter."
      },
      {
        "kind": "quiz",
        "prompt": "A test fails only on CI. A productive first step is…",
        "options": [
          "Compare runtime, environment, test data, and the exact failure output",
          "Delete the test",
          "Assume CI is wrong",
          "Commit a skipped test"
        ],
        "answerIndex": 0,
        "explanation": "Reproduce with evidence: inspect logs and versions, then isolate environmental assumptions such as time, ordering, and shared state."
      }
    ]
  },
  {
    "id": "u15-l2",
    "unit": 15,
    "title": "Deploy & Operate an App",
    "type": "learn",
    "xpReward": 10,
    "mode": "console",
    "hook": "Deployment moves a tested build into an environment that serves real users. Configure secrets and database access on the server, apply reviewed migrations deliberately, verify health, and watch logs and error rates after release.",
    "exercises": [
      {
        "kind": "quiz",
        "prompt": "Where should production secrets be configured?",
        "options": [
          "In the hosting provider's secret/environment settings",
          "In the public JavaScript bundle",
          "In a committed .env file",
          "In a GitHub issue"
        ],
        "answerIndex": 0,
        "explanation": "Keep secrets server-side and out of Git, logs, screenshots, and client bundles."
      },
      {
        "kind": "quiz",
        "prompt": "Before a production deployment, a database migration should be…",
        "options": [
          "Reviewed, tested, and applied through the planned release process",
          "Run manually with guessed SQL",
          "Ignored because ORM handles everything",
          "Copied into the frontend"
        ],
        "answerIndex": 0,
        "explanation": "Migrations can affect availability and data. Test them and plan compatible rollout and recovery."
      },
      {
        "kind": "quiz",
        "prompt": "After a deployment, what is a useful verification?",
        "options": [
          "Check the health endpoint, logs, and a key user flow",
          "Assume green means everything works",
          "Delete the previous release immediately",
          "Share all environment variables"
        ],
        "answerIndex": 0,
        "explanation": "Confirm the running app behaves correctly and look for errors or unusual latency."
      },
      {
        "kind": "quiz",
        "prompt": "Why keep a rollback or recovery plan?",
        "options": [
          "To restore service safely if the release causes problems",
          "To avoid running tests",
          "To make secrets public",
          "To skip monitoring"
        ],
        "answerIndex": 0,
        "explanation": "A release plan should include a safe path to recover application and database state if something goes wrong."
      },
      {
        "kind": "quiz",
        "prompt": "What does HTTPS provide for a deployed site?",
        "options": [
          "Encrypted communication between client and server",
          "Database backups automatically",
          "Protection from every application bug",
          "Authentication by itself"
        ],
        "answerIndex": 0,
        "explanation": "HTTPS protects data in transit, but does not replace authorization, secure storage, or input validation."
      }
    ]
  }
];
