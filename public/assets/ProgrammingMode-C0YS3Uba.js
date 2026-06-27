import{$ as e,A as t,B as n,C as r,F as i,G as a,H as o,I as s,J as c,K as l,L as u,M as d,N as f,P as p,Q as ee,R as m,T as te,U as h,V as g,W as _,X as v,Y as y,Z as b,a as ne,b as re,d as x,h as ie,j as S,k as ae,l as oe,m as se,o as C,p as ce,r as le,s as ue,v as de,x as fe}from"./index-BzxAmfIb.js";import{i as pe,n as me,r as he,t as ge}from"./ResultReport-D4E_OiH0.js";import{t as _e}from"./_plugin-vue_export-helper-BDNMzG2s.js";import{t as ve}from"./VirtualKeyboard-BYRPP8ax.js";var ye={class:`programming-page`},be={key:0,class:`ready-overlay`},xe={class:`ready-container`},Se={key:0,class:`ready-btn`},Ce={key:1,class:`countdown-number`},we={key:1,class:`esc-hint`},Te={class:`title-bar`},Ee={class:`title-left`},De={class:`title-actions`},Oe={class:`lang-btn-group`},ke=[`onClick`],Ae={class:`vscode-container`},je={class:`sidebar`},Me={class:`sidebar-header`},Ne={class:`file-tree`},Pe={class:`file-item active`},Fe={class:`file-item`},Ie={class:`editor-area`},Le={class:`tab-bar`},Re={class:`tab active`},ze={class:`code-editor`},Be={class:`line-numbers`},Ve={key:0,class:`right-panel`},He={class:`panel-header`},Ue={class:`hint-content`},We={class:`hint-section`},Ge={class:`hint-char`},Ke={class:`hint-section`},qe={class:`hint-context`},Je={class:`status-bar`},Ye={class:`status-left`},Xe={class:`status-item`},Ze={class:`status-item`},Qe={class:`status-item`},$e={class:`status-center`},et={class:`status-right`},tt={class:`status-item`},nt={class:`status-item error`},rt={class:`hint-popup-item active`},it={class:`hint-icon`},at={key:4,class:`result-overlay`},ot={class:`result-content`},st={class:`action-buttons`},w=_e({__name:`ProgrammingMode`,setup(_e){let w={javascript:{easy:`function hello() {
  console.log("Hello World");
}`,medium:`function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

const result = fibonacci(10);
console.log(result);`,hard:`class EventEmitter {
  constructor() {
    this.events = {};
  }

  on(event, listener) {
    if (!this.events[event]) {
      this.events[event] = [];
    }
    this.events[event].push(listener);
    return this;
  }

  emit(event, ...args) {
    const listeners = this.events[event];
    if (listeners) {
      listeners.forEach(fn => fn(...args));
    }
    return this;
  }
}`,expert:`const http = require('http');
const url = require('url');

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const path = parsedUrl.pathname;
  const method = req.method.toUpperCase();

  if (path === '/api/users' && method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ users: ['Alice', 'Bob', 'Charlie'] }));
  } else if (path === '/api/users' && method === 'POST') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      res.writeHead(201, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ created: JSON.parse(body) }));
    });
  } else {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Not Found' }));
  }
});

server.listen(3000, () => {
  console.log('Server running on port 3000');
});`},python:{easy:`def hello():
    print("Hello World")`,medium:`def fibonacci(n):
    if n <= 1:
        return n
    return fibonacci(n-1) + fibonacci(n-2)

result = fibonacci(10)
print(result)`,hard:`class EventEmitter:
    def __init__(self):
        self.events = {}

    def on(self, event, listener):
        if event not in self.events:
            self.events[event] = []
        self.events[event].append(listener)
        return self

    def emit(self, event, *args):
        listeners = self.events.get(event)
        if listeners:
            for fn in listeners:
                fn(*args)
        return self`,expert:`from flask import Flask, request, jsonify
from functools import wraps
import jwt
import datetime

app = Flask(__name__)
app.config['SECRET_KEY'] = 'your-secret-key'

def token_required(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        token = request.headers.get('Authorization')
        if not token:
            return jsonify({'message': 'Token is missing'}), 401
        try:
            data = jwt.decode(token, app.config['SECRET_KEY'], algorithms=['HS256'])
        except jwt.InvalidTokenError:
            return jsonify({'message': 'Token is invalid'}), 401
        return f(*args, **kwargs)
    return decorated

@app.route('/api/login', methods=['POST'])
def login():
    auth = request.get_json()
    if auth and auth.get('username') == 'admin' and auth.get('password') == 'secret':
        token = jwt.encode({
            'user': auth['username'],
            'exp': datetime.datetime.utcnow() + datetime.timedelta(hours=24)
        }, app.config['SECRET_KEY'], algorithm='HS256')
        return jsonify({'token': token})
    return jsonify({'message': 'Invalid credentials'}), 401

@app.route('/api/protected', methods=['GET'])
@token_required
def protected():
    return jsonify({'message': 'This is protected data'})

if __name__ == '__main__':
    app.run(debug=True)`},java:{easy:`public class Main {
    public static void main(String[] args) {
        System.out.println("Hello World");
    }
}`,medium:`public class Main {
    public static int fibonacci(int n) {
        if (n <= 1) return n;
        return fibonacci(n-1) + fibonacci(n-2);
    }

    public static void main(String[] args) {
        int result = fibonacci(10);
        System.out.println(result);
    }
}`,hard:`import java.util.*;

public class Solution {
    public List<List<Integer>> permute(int[] nums) {
        List<List<Integer>> result = new ArrayList<>();
        backtrack(result, new ArrayList<>(), nums);
        return result;
    }

    private void backtrack(List<List<Integer>> result,
            List<Integer> tempList, int[] nums) {
        if (tempList.size() == nums.length) {
            result.add(new ArrayList<>(tempList));
        } else {
            for (int i = 0; i < nums.length; i++) {
                if (tempList.contains(nums[i])) continue;
                tempList.add(nums[i]);
                backtrack(result, tempList, nums);
                tempList.remove(tempList.size() - 1);
            }
        }
    }
}`,expert:`import java.sql.*;
import java.util.concurrent.*;
import java.util.logging.*;

public class DatabaseConnectionPool {
    private static final Logger LOGGER = Logger.getLogger(DatabaseConnectionPool.class.getName());
    private final BlockingQueue<Connection> pool;
    private final String url;
    private final String username;
    private final String password;
    private final int maxConnections;
    private volatile boolean shutdown = false;

    public DatabaseConnectionPool(String url, String username, String password, int maxConnections) {
        this.url = url;
        this.username = username;
        this.password = password;
        this.maxConnections = maxConnections;
        this.pool = new LinkedBlockingQueue<>(maxConnections);
        initializePool();
    }

    private void initializePool() {
        try {
            for (int i = 0; i < maxConnections; i++) {
                Connection conn = createConnection();
                pool.offer(conn);
            }
            LOGGER.info("Connection pool initialized with " + maxConnections + " connections");
        } catch (SQLException e) {
            throw new RuntimeException("Failed to initialize connection pool", e);
        }
    }

    private Connection createConnection() throws SQLException {
        return DriverManager.getConnection(url, username, password);
    }

    public Connection acquireConnection() throws InterruptedException {
        if (shutdown) {
            throw new IllegalStateException("Pool is shutdown");
        }
        return pool.take();
    }

    public void releaseConnection(Connection conn) {
        if (conn != null && !shutdown) {
            pool.offer(conn);
        }
    }

    public synchronized void shutdown() {
        shutdown = true;
        for (Connection conn : pool) {
            try {
                conn.close();
            } catch (SQLException e) {
                LOGGER.warning("Error closing connection: " + e.getMessage());
            }
        }
        pool.clear();
        LOGGER.info("Connection pool shutdown complete");
    }
}`},cpp:{easy:`#include <iostream>
using namespace std;

int main() {
    cout << "Hello World" << endl;
    return 0;
}`,medium:`#include <iostream>
using namespace std;

int fibonacci(int n) {
    if (n <= 1) return n;
    return fibonacci(n-1) + fibonacci(n-2);
}

int main() {
    int result = fibonacci(10);
    cout << result << endl;
    return 0;
}`,hard:`#include <vector>
#include <algorithm>
using namespace std;

class Solution {
public:
    vector<vector<int>> permute(vector<int>& nums) {
        vector<vector<int>> result;
        backtrack(result, {}, nums);
        return result;
    }

private:
    void backtrack(vector<vector<int>>& result,
            vector<int> tempList, vector<int>& nums) {
        if (tempList.size() == nums.size()) {
            result.push_back(tempList);
        } else {
            for (int i = 0; i < nums.size(); i++) {
                if (find(tempList.begin(), tempList.end(),
                    nums[i]) != tempList.end()) continue;
                tempList.push_back(nums[i]);
                backtrack(result, tempList, nums);
                tempList.pop_back();
            }
        }
    }
};`,expert:`#include <iostream>
#include <memory>
#include <thread>
#include <mutex>
#include <condition_variable>
#include <queue>
#include <functional>
#include <future>
#include <vector>

class ThreadPool {
public:
    explicit ThreadPool(size_t numThreads) : stop(false) {
        for (size_t i = 0; i < numThreads; ++i) {
            workers.emplace_back([this] {
                while (true) {
                    std::function<void()> task;
                    {
                        std::unique_lock<std::mutex> lock(queueMutex);
                        condition.wait(lock, [this] {
                            return stop || !tasks.empty();
                        });
                        if (stop && tasks.empty()) {
                            return;
                        }
                        task = std::move(tasks.front());
                        tasks.pop();
                    }
                    task();
                }
            });
        }
    }

    template<typename F, typename... Args>
    auto enqueue(F&& f, Args&&... args) -> std::future<decltype(f(args...))> {
        using returnType = decltype(f(args...));
        auto task = std::make_shared<std::packaged_task<returnType()>>(
            std::bind(std::forward<F>(f), std::forward<Args>(args)...)
        );
        std::future<returnType> result = task->get_future();
        {
            std::unique_lock<std::mutex> lock(queueMutex);
            if (stop) {
                throw std::runtime_error("Cannot enqueue on stopped ThreadPool");
            }
            tasks.emplace([task]() { (*task)(); });
        }
        condition.notify_one();
        return result;
    }

    ~ThreadPool() {
        {
            std::unique_lock<std::mutex> lock(queueMutex);
            stop = true;
        }
        condition.notify_all();
        for (std::thread& worker : workers) {
            worker.join();
        }
    }

private:
    std::vector<std::thread> workers;
    std::queue<std::function<void()>> tasks;
    std::mutex queueMutex;
    std::condition_variable condition;
    bool stop;
};`},typescript:{easy:`function greet(name: string): string {
  return \`Hello, \${name}!\`;
}

console.log(greet("World"));`,medium:`interface User {
  id: number;
  name: string;
  email: string;
}

class UserRepository {
  private users: User[] = [];

  add(user: User): void {
    this.users.push(user);
  }

  findById(id: number): User | undefined {
    return this.users.find(u => u.id === id);
  }

  findAll(): User[] {
    return [...this.users];
  }
}

const repo = new UserRepository();
repo.add({ id: 1, name: "Alice", email: "alice@example.com" });
console.log(repo.findAll());`,hard:`type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE';

interface Route<T = unknown> {
  path: string;
  method: HttpMethod;
  handler: (req: Request, res: Response<T>) => void;
}

class Router {
  private routes: Route[] = [];

  get<T>(path: string, handler: Route<T>['handler']): void {
    this.routes.push({ path, method: 'GET', handler });
  }

  post<T>(path: string, handler: Route<T>['handler']): void {
    this.routes.push({ path, method: 'POST', handler });
  }

  match(path: string, method: HttpMethod): Route | undefined {
    return this.routes.find(r => r.path === path && r.method === method);
  }
}

interface Request {
  params: Record<string, string>;
  body: unknown;
}

interface Response<T> {
  status(code: number): Response<T>;
  json(data: T): void;
}`,expert:`type AsyncResult<T, E = Error> = 
  | { ok: true; value: T }
  | { ok: false; error: E };

class Result<T, E = Error> {
  private constructor(private val: AsyncResult<T, E>) {}

  static ok<T>(value: T): Result<T, never> {
    return new Result({ ok: true, value });
  }

  static err<E extends Error>(error: E): Result<never, E> {
    return new Result({ ok: false, error });
  }

  map<U>(fn: (val: T) => U): Result<U, E> {
    if (this.val.ok) {
      return Result.ok(fn(this.val.value));
    }
    return new Result(this.val as AsyncResult<U, E>);
  }

  flatMap<U>(fn: (val: T) => Result<U, E>): Result<U, E> {
    if (this.val.ok) {
      return fn(this.val.value);
    }
    return new Result(this.val as AsyncResult<U, E>);
  }

  unwrap(): T {
    if (this.val.ok) {
      return this.val.value;
    }
    throw this.val.error;
  }

  unwrapOr(defaultValue: T): T {
    return this.val.ok ? this.val.value : defaultValue;
  }
}

async function fetchUser(id: number): Promise<Result<User, NetworkError>> {
  try {
    const response = await fetch(\`/api/users/\${id}\`);
    if (!response.ok) {
      return Result.err(new NetworkError(\`HTTP \${response.status}\`));
    }
    const data = await response.json();
    return Result.ok(data as User);
  } catch (e) {
    return Result.err(new NetworkError(e instanceof Error ? e.message : 'Unknown error'));
  }
}

class NetworkError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'NetworkError';
  }
}`},go:{easy:`package main

import "fmt"

func main() {
    fmt.Println("Hello World")
}`,medium:`package main

import "fmt"

func fibonacci(n int) int {
    if n <= 1 {
        return n
    }
    return fibonacci(n-1) + fibonacci(n-2)
}

func main() {
    result := fibonacci(10)
    fmt.Println(result)
}`,hard:`package main

import (
    "fmt"
    "sync"
)

type SafeCounter struct {
    mu    sync.Mutex
    count int
}

func (c *SafeCounter) Inc() {
    c.mu.Lock()
    defer c.mu.Unlock()
    c.count++
}

func (c *SafeCounter) Value() int {
    c.mu.Lock()
    defer c.mu.Unlock()
    return c.count
}

func main() {
    counter := &SafeCounter{}
    var wg sync.WaitGroup

    for i := 0; i < 1000; i++ {
        wg.Add(1)
        go func() {
            defer wg.Done()
            counter.Inc()
        }()
    }

    wg.Wait()
    fmt.Println("Final count:", counter.Value())
}`,expert:`package main

import (
    "context"
    "fmt"
    "log"
    "net/http"
    "os"
    "os/signal"
    "syscall"
    "time"
)

type Server struct {
    httpServer *http.Server
    router     *http.ServeMux
}

func NewServer(addr string) *Server {
    router := http.NewServeMux()
    s := &Server{
        router: router,
        httpServer: &http.Server{
            Addr:         addr,
            Handler:      router,
            ReadTimeout:  15 * time.Second,
            WriteTimeout: 15 * time.Second,
        },
    }
    s.routes()
    return s
}

func (s *Server) routes() {
    s.router.HandleFunc("/health", s.handleHealth)
    s.router.HandleFunc("/api/users", s.handleUsers)
}

func (s *Server) handleHealth(w http.ResponseWriter, r *http.Request) {
    w.Header().Set("Content-Type", "application/json")
    w.WriteHeader(http.StatusOK)
    fmt.Fprintf(w, \`{"status":"healthy"}\`)
}

func (s *Server) handleUsers(w http.ResponseWriter, r *http.Request) {
    switch r.Method {
    case http.MethodGet:
        w.Header().Set("Content-Type", "application/json")
        fmt.Fprintf(w, \`{"users":["Alice","Bob"]}\`)
    case http.MethodPost:
        w.WriteHeader(http.StatusCreated)
        fmt.Fprintf(w, \`{"created":true}\`)
    default:
        w.WriteHeader(http.StatusMethodNotAllowed)
    }
}

func (s *Server) Start() error {
    return s.httpServer.ListenAndServe()
}

func (s *Server) Shutdown(ctx context.Context) error {
    return s.httpServer.Shutdown(ctx)
}

func main() {
    server := NewServer(":8080")

    go func() {
        log.Println("Server starting on :8080")
        if err := server.Start(); err != nil && err != http.ErrServerClosed {
            log.Fatalf("Server error: %v", err)
        }
    }()

    quit := make(chan os.Signal, 1)
    signal.Notify(quit, syscall.SIGINT, syscall.SIGTERM)
    <-quit

    log.Println("Shutting down server...")
    ctx, cancel := context.WithTimeout(context.Background(), 30*time.Second)
    defer cancel()

    if err := server.Shutdown(ctx); err != nil {
        log.Fatalf("Server forced to shutdown: %v", err)
    }
    log.Println("Server exited")
}`},rust:{easy:`fn main() {
    println!("Hello World");
}`,medium:`fn fibonacci(n: u32) -> u32 {
    match n {
        0 | 1 => n,
        _ => fibonacci(n - 1) + fibonacci(n - 2),
    }
}

fn main() {
    let result = fibonacci(10);
    println!("{}", result);
}`,hard:`use std::sync::{Arc, Mutex};
use std::thread;

struct SafeCounter {
    count: Mutex<i32>,
}

impl SafeCounter {
    fn new() -> Self {
        SafeCounter {
            count: Mutex::new(0),
        }
    }

    fn increment(&self) {
        let mut count = self.count.lock().unwrap();
        *count += 1;
    }

    fn get(&self) -> i32 {
        *self.count.lock().unwrap()
    }
}

fn main() {
    let counter = Arc::new(SafeCounter::new());
    let mut handles = vec![];

    for _ in 0..1000 {
        let counter = Arc::clone(&counter);
        let handle = thread::spawn(move || {
            counter.increment();
        });
        handles.push(handle);
    }

    for handle in handles {
        handle.join().unwrap();
    }

    println!("Final count: {}", counter.get());
}`,expert:`use actix_web::{web, App, HttpResponse, HttpServer, Responder};
use serde::{Deserialize, Serialize};
use std::sync::Mutex;

#[derive(Serialize, Deserialize, Clone)]
struct User {
    id: u64,
    name: String,
    email: String,
}

struct AppState {
    users: Mutex<Vec<User>>,
}

async fn get_users(data: web::Data<AppState>) -> impl Responder {
    let users = data.users.lock().unwrap();
    HttpResponse::Ok().json(&*users)
}

async fn get_user(data: web::Data<AppState>, path: web::Path<u64>) -> impl Responder {
    let users = data.users.lock().unwrap();
    match users.iter().find(|u| u.id == *path) {
        Some(user) => HttpResponse::Ok().json(user),
        None => HttpResponse::NotFound().json("User not found"),
    }
}

async fn create_user(data: web::Data<AppState>, user: web::Json<User>) -> impl Responder {
    let mut users = data.users.lock().unwrap();
    users.push(user.into_inner());
    HttpResponse::Created().json("User created")
}

#[actix_web::main]
async fn main() -> std::io::Result<()> {
    let app_state = web::Data::new(AppState {
        users: Mutex::new(vec![
            User {
                id: 1,
                name: "Alice".to_string(),
                email: "alice@example.com".to_string(),
            },
        ]),
    });

    HttpServer::new(move || {
        App::new()
            .app_data(app_state.clone())
            .route("/api/users", web::get().to(get_users))
            .route("/api/users", web::post().to(create_user))
            .route("/api/users/{id}", web::get().to(get_user))
    })
    .bind("127.0.0.1:8080")?
    .run()
    .await
}`}},T=y(`javascript`),E=y(`medium`),ct=[{label:`Py`,value:`python`},{label:`JS`,value:`javascript`},{label:`Java`,value:`java`},{label:`C++`,value:`cpp`}],lt=()=>{V.value||loadCodeSnippet()},D=y(!1),ut=y(!0),O=y(0),k=y(``),A=y(!1),j=y(null),M=y(null),N=y(!0),P=y(3),F=y(!1),I=null,L=y(!1),R=y(!1),z=y(!1),B=y(!1),dt=y(null),ft=y(null),V=y(``),pt=y(``),mt=c({show:!1,style:{top:`0px`,left:`0px`}}),H=S(()=>({javascript:`js`,python:`py`,java:`java`,cpp:`cpp`})[T.value]||`js`),ht={js:`javascript`,py:`python`,java:`java`,cpp:`cpp`,txt:`javascript`,html:`javascript`,css:`javascript`},gt=e=>{let t=e.target.files[0];if(!t)return;let n=ht[t.name.split(`.`).pop()?.toLowerCase()||``];n&&(T.value=n),pt.value=t.name;let r=new FileReader;r.onload=e=>{V.value=e.target.result,E.value=`custom`,Q()},r.readAsText(t),e.target.value=``},_t=()=>{ft.value?.click()},U=S(()=>E.value===`custom`?V.value||w.javascript.medium:w[T.value]?.[E.value]||w.javascript.medium),W=y([]),vt=()=>{W.value=U.value.split(``).map(e=>({key:e,status:`pending`}))},G=(e,t)=>{if(e<0||e>=W.value.length)return null;let n=W.value[e].status;return W.value[e].status=t,n};G.nextExpected=()=>W.value[O.value]?.key||``,G.totalChars=S(()=>W.value.length);let K=()=>W.value[O.value]?.key||``,yt=()=>{let e=U.value,t=O.value,n=Math.max(0,t-20),r=Math.min(e.length,t+20);return e.slice(n,r)},bt=S(()=>{let e=U.value,t=1;for(let n=0;n<O.value&&n<e.length;n++)e[n]===`
`&&t++;return t}),xt=S(()=>U.value.split(`
`).length),St=S(()=>{let e=U.value.split(`
`),t=`function.class.const.let.var.return.if.else.for.while.new.this.import.from.export.default.def.print.self.public.private.static.void.int.String.include.using.namespace.vector.template.cout.endl`.split(`.`),n=[`console`,`log`,`Math`,`Array`,`Object`,`Promise`,`System`,`out`,`println`,`find`,`begin`,`end`,`push_back`,`pop_back`,`size`,`contains`,`add`,`append`],r=0;return e.map((e,i)=>{let a=[],o=0;for(;o<e.length;){let i=`plain`,s=1;if(e[o]===`"`||e[o]===`'`){let t=e[o];for(i=`string`,s=1,o++;o<e.length&&e[o]!==t;)s++,o++;o<e.length&&(s++,o++),o-=s}else if(e[o]===`/`&&e[o+1]===`/`)i=`comment`,s=e.length-o,o=e.length;else if(e[o]===`#`)i=`comment`,s=e.length-o,o=e.length;else if(/\d/.test(e[o])){for(i=`number`,s=0;o<e.length&&/[\d.]/.test(e[o]);)s++,o++;o-=s}else if(/[a-zA-Z_]/.test(e[o])){let r=``;for(s=0;o<e.length&&/[a-zA-Z0-9_]/.test(e[o]);)r+=e[o],s++,o++;i=t.includes(r)?`keyword`:n.includes(r)?`builtin`:`identifier`,o-=s}else if(`+-*/%=<>!&|^~?:`.includes(e[o])){for(i=`operator`,s=0;o<e.length&&`+-*/%=<>!&|^~?:`.includes(e[o]);)s++,o++;o-=s}else i=`(){}[]`.includes(e[o])?`bracket`:`plain`;for(let t=0;t<s;t++){let n=r+t,s=n===O.value,c=W.value[n]?.status||`pending`;a.push({value:e[o+t]||` `,type:i,status:c,isCurrent:s})}r+=s,o+=s}return r++,{chars:a}})}),q=S(()=>U.value.length),Ct=S(()=>O.value),wt=S(()=>q.value===0?0:Math.min(Math.round(Ct.value/q.value*100),100)),J=c({speed:0,accuracy:100,elapsedTime:0,correctCount:0,wrongCount:0,backspaceCount:0}),Tt=()=>{R.value=!0,P.value=3,pe(),I=setInterval(()=>{P.value--,P.value>0&&pe(),P.value<=0&&(clearInterval(I),R.value=!1,N.value=!1,F.value=!0,Et(),startPractice())},1e3)},Et=()=>{document.body.style.pointerEvents=`none`,document.body.style.userSelect=`none`},Y=()=>{document.body.style.pointerEvents=``,document.body.style.userSelect=``},Dt=e=>{if(R.value){e.preventDefault();return}if(N.value&&e.key===` `&&P.value===3){e.preventDefault(),L.value=!0,Tt();return}if(L.value&&e.key===` `){L.value=!1,e.preventDefault();return}e.key===`Escape`&&!N.value&&(Y(),F.value=!1,z.value=!0,clearInterval(j.value),A.value=!0)},Ot=e=>{let t=Math.floor(e/60),n=e%60;return`${t.toString().padStart(2,`0`)}:${n.toString().padStart(2,`0`)}`},kt=()=>{j.value=setInterval(()=>{M.value&&(J.elapsedTime=Math.floor((Date.now()-M.value)/1e3))},1e3)},X=()=>{let e=J.correctCount+J.wrongCount;e>0&&(J.accuracy=Math.round(J.correctCount/e*100)),J.elapsedTime>0&&(J.speed=Math.round(J.correctCount/J.elapsedTime*60))},At=()=>{let e=J.correctCount,t=J.elapsedTime||1,n=J.wrongCount,r=J.accuracy/100,i=J.speed,a=J.backspaceCount;if(t===0||e===0)return 0;let o=(e-n)/e,s=parseFloat(localStorage.getItem(`typedance_k1`))||.2,c=parseFloat(localStorage.getItem(`typedance_k2`))||.1,l=parseFloat(localStorage.getItem(`typedance_k3`))||.4,u=o*o*r+s*i,d=c*(n+1)**3*(a+1)*l*t;return d===0?0:Math.round(u/d*10)/10},jt=()=>{let e=At();e>parseInt(localStorage.getItem(`typedance_best_programming`)||`0`,10)&&localStorage.setItem(`typedance_best_programming`,String(e))},Mt=()=>{B.value=!0,Y(),F.value=!1,j.value&&clearInterval(j.value),A.value=!0,jt()},Nt=le(),Z=()=>{clearInterval(j.value),clearInterval(I),Y(),F.value=!1,Nt.push(`/`)},Q=()=>{A.value=!1,z.value=!1,B.value=!1,O.value=0,J.correctCount=0,J.wrongCount=0,J.backspaceCount=0,J.speed=0,J.accuracy=100,J.elapsedTime=0,M.value=null,F.value=!1,N.value=!0,P.value=3,L.value=!1,vt()},Pt=e=>{if(N.value||A.value)return;let t=K();t&&(M.value||(M.value=Date.now(),kt()),e===t?(G(O.value,`correct`),J.correctCount++):(G(O.value,`wrong`),J.wrongCount++),O.value++,X(),O.value>=U.value.length&&Mt())},Ft=he({currentIndex:O,showResult:A,showReadyScreen:N,startTime:M,startTimer:kt,getExpectedChar:K,markChar:G,stats:J,updateStats:X,finishTraining:Mt,activeKey:k,caseInsensitive:!1,enableSound:!0,enableBackspace:!0,isChinese:!1,isFinished:B,onBackspace:()=>{J.backspaceCount++}}),$=null;return n(()=>{document.addEventListener(`keydown`,Dt),vt(),$=me(Ft)}),g(()=>{document.removeEventListener(`keydown`,Dt),clearInterval(I),j.value&&clearInterval(j.value),$&&$()}),a([T,E],()=>{Q()}),(n,a)=>{let c=_(`el-icon`),g=_(`el-button`),y=_(`el-progress`);return o(),i(`div`,ye,[N.value?(o(),i(`div`,be,[d(`div`,xe,[d(`button`,{class:`home-link-btn`,onClick:Z},`← 返回首页`),P.value===3?(o(),i(`button`,Se,` 准备就绪（按下空格键启动倒计时） `)):(o(),i(`div`,Ce,e(P.value>0?P.value:`开始`),1))])])):p(``,!0),F.value?(o(),i(`div`,we,`按 ESC 结束练习`)):p(``,!0),d(`div`,Te,[d(`div`,Ee,[m(g,{text:``,class:`back-btn`,onClick:a[0]||=e=>n.$router.push(`/`)},{default:l(()=>[m(c,null,{default:l(()=>[m(v(ne))]),_:1})]),_:1}),a[4]||=d(`span`,{class:`title-text`},`编程模式`,-1)]),d(`div`,De,[d(`div`,Oe,[(o(),i(t,null,h(ct,t=>d(`button`,{key:t.value,class:b([`lang-btn`,{active:T.value===t.value}]),onClick:e=>{T.value=t.value,lt()}},e(t.label),11,ke)),64))]),m(g,{size:`small`,onMousedown:a[1]||=ae(()=>{},[`prevent`]),onClick:_t},{default:l(()=>[m(c,null,{default:l(()=>[m(v(r))]),_:1}),a[5]||=d(`span`,{style:{"margin-left":`4px`}},`上传文件`,-1)]),_:1}),d(`input`,{ref_key:`fileInputRef`,ref:ft,type:`file`,style:{display:`none`,position:`absolute`,visibility:`hidden`},accept:`.js,.py,.java,.cpp,.txt,.html,.css`,onChange:gt},null,544),m(g,{type:D.value?`primary`:`default`,size:`small`,onClick:a[2]||=e=>D.value=!D.value},{default:l(()=>[m(c,null,{default:l(()=>[m(v(se))]),_:1})]),_:1},8,[`type`])])]),d(`div`,Ae,[d(`div`,je,[d(`div`,Me,[m(c,null,{default:l(()=>[m(v(ce))]),_:1}),a[6]||=d(`span`,null,`资源管理器`,-1)]),d(`div`,Ne,[d(`div`,Pe,[m(c,null,{default:l(()=>[m(v(x))]),_:1}),d(`span`,null,e(pt.value||`main.${H.value}`),1)]),d(`div`,Fe,[m(c,null,{default:l(()=>[m(v(x))]),_:1}),d(`span`,null,`utils.`+e(H.value),1)])])]),d(`div`,Ie,[d(`div`,Le,[d(`div`,Re,[m(c,null,{default:l(()=>[m(v(x))]),_:1}),d(`span`,null,`main.`+e(H.value),1),m(c,{class:`tab-close`},{default:l(()=>[m(v(oe))]),_:1})])]),d(`div`,ze,[d(`div`,Be,[(o(!0),i(t,null,h(xt.value,t=>(o(),i(`div`,{key:t,class:b([`line-num`,{"current-line":bt.value===t}])},e(t),3))),128))]),d(`div`,{class:`code-content`,ref_key:`codeContentRef`,ref:dt},[(o(!0),i(t,null,h(St.value,(n,r)=>(o(),i(`div`,{key:r,class:b([`code-line`,{"current-line":bt.value===r+1}])},[(o(!0),i(t,null,h(n.chars,(t,n)=>(o(),i(`span`,{key:n,class:b([`code-char`,[t.type,{current:t.isCurrent,correct:t.status===`correct`,wrong:t.status===`wrong`}]])},e(t.value===` `?`\xA0`:t.value),3))),128))],2))),128))],512),a[7]||=d(`div`,{class:`scrollbar-placeholder`},null,-1)])]),ut.value?(o(),i(`div`,Ve,[d(`div`,He,[m(c,null,{default:l(()=>[m(v(ie))]),_:1}),a[8]||=d(`span`,null,`代码提示`,-1)]),d(`div`,Ue,[d(`div`,We,[a[9]||=d(`h4`,null,`当前字符`,-1),d(`div`,Ge,[d(`code`,null,e(K()===`
`?`↵ 换行`:K()),1)])]),d(`div`,Ke,[a[10]||=d(`h4`,null,`上下文`,-1),d(`pre`,qe,e(yt()),1)]),a[11]||=s(`<div class="hint-section" data-v-93e46d74><h4 data-v-93e46d74>快捷键</h4><div class="hint-keys" data-v-93e46d74><div class="hint-key" data-v-93e46d74><kbd data-v-93e46d74>Backspace</kbd> 回退</div><div class="hint-key" data-v-93e46d74><kbd data-v-93e46d74>Tab</kbd> 缩进</div><div class="hint-key" data-v-93e46d74><kbd data-v-93e46d74>Enter</kbd> 换行</div></div></div>`,1)])])):p(``,!0)]),d(`div`,Je,[d(`div`,Ye,[d(`span`,Xe,[m(c,null,{default:l(()=>[m(v(C))]),_:1}),u(` `+e(T.value.toUpperCase()),1)]),d(`span`,Ze,[m(c,null,{default:l(()=>[m(v(re))]),_:1}),u(` `+e(Ot(J.elapsedTime)),1)]),d(`span`,Qe,[m(c,null,{default:l(()=>[m(v(fe))]),_:1}),u(` `+e(J.speed)+` CPM `,1)])]),d(`div`,$e,[m(y,{percentage:wt.value,"stroke-width":6,"show-text":!1,style:{width:`150px`}},null,8,[`percentage`]),d(`span`,null,e(Ct.value)+` / `+e(q.value),1)]),d(`div`,et,[d(`span`,{class:b([`status-item`,{good:J.accuracy>=95,warn:J.accuracy<80}])},[m(c,null,{default:l(()=>[J.accuracy>=95?(o(),f(v(C),{key:0})):(o(),f(v(te),{key:1}))]),_:1}),u(` 准确率 `+e(J.accuracy)+`% `,1)],2),d(`span`,tt,[m(c,null,{default:l(()=>[m(v(C))]),_:1}),u(` `+e(J.correctCount)+` 正确 `,1)]),d(`span`,nt,[m(c,null,{default:l(()=>[m(v(ue))]),_:1}),u(` `+e(J.wrongCount)+` 错误 `,1)])])]),D.value?(o(),f(ve,{key:2,"active-key":k.value,"show-fingers":!1,class:`keyboard-section`,onKeyPress:Pt},null,8,[`active-key`])):p(``,!0),mt.show?(o(),i(`div`,{key:3,class:`hint-popup`,style:ee(mt.style)},[a[13]||=d(`div`,{class:`hint-popup-header`},`代码提示`,-1),d(`div`,rt,[d(`span`,it,e(K()===`
`?`↵`:K()),1),a[12]||=d(`span`,{class:`hint-label`},`下一个字符`,-1)])],4)):p(``,!0),A.value&&z.value?(o(),i(`div`,at,[d(`div`,ot,[a[16]||=d(`div`,{class:`result-icon invalid`},`✕`,-1),a[17]||=d(`h2`,{class:`result-title`},`成绩无效`,-1),a[18]||=d(`p`,{class:`result-desc`},`未完成全部打字任务，成绩不予记录`,-1),d(`div`,st,[m(g,{type:`primary`,size:`large`,onClick:Q},{default:l(()=>[m(c,null,{default:l(()=>[m(v(de))]),_:1}),a[14]||=u(` 再来一次 `,-1)]),_:1}),m(g,{size:`large`,onClick:Z},{default:l(()=>[...a[15]||=[u(` 返回首页 `,-1)]]),_:1})])])])):p(``,!0),A.value&&!z.value?(o(),f(ge,{key:5,speed:J.speed,accuracy:J.accuracy,"elapsed-time":J.elapsedTime,"correct-count":J.correctCount,"wrong-count":J.wrongCount,"backspace-count":J.backspaceCount,mode:`编程模式`,onClose:a[3]||=e=>A.value=!1,onRestart:Q},null,8,[`speed`,`accuracy`,`elapsed-time`,`correct-count`,`wrong-count`,`backspace-count`])):p(``,!0)])}}},[[`__scopeId`,`data-v-93e46d74`]]);export{w as default};