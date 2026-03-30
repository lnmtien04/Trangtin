var express = require('express');
var app = express();
var mongoose = require('mongoose');
var session = require('express-session');
var path = require('path');

// Import routers
var indexRouter = require('./routers/index');
var authRouter = require('./routers/auth');
var chudeRouter = require('./routers/chude');
var taikhoanRouter = require('./routers/taikhoan');
var baivietRouter = require('./routers/baiviet');

// Kết nối MongoDB
var uri = 'mongodb+srv://lnmtien04_db_user:minhtien123@cluster0.aiigfkq.mongodb.net/trangtin?retryWrites=true&w=majority';
mongoose.connect(uri).catch(err => console.log(err));

// Cấu hình view
app.set('views', './views');
app.set('view engine', 'ejs');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/', express.static(path.join(__dirname, 'public')));

// Session
app.use(session({
    name: 'iNews',
    secret: 'Mèo méo meo mèo meo',
    resave: false,
    saveUninitialized: false,
    cookie: {
        maxAge: 30 * 24 * 60 * 60 * 1000
    }
}));

// Middleware thông báo
app.use((req, res, next) => {
    res.locals.session = req.session;
    var err = req.session.error;
    var msg = req.session.success;
    delete req.session.error;
    delete req.session.success;
    res.locals.message = '';
    if (err) res.locals.message = '<span class="text-danger">' + err + '</span>';
    if (msg) res.locals.message = '<span class="text-success">' + msg + '</span>';
    next();
});

// Sử dụng routers
app.use('/', indexRouter);
app.use('/', authRouter);
app.use('/chude', chudeRouter);
app.use('/taikhoan', taikhoanRouter);
app.use('/baiviet', baivietRouter);

// Route test
app.get('/ping', (req, res) => res.send('pong'));

app.listen(3000, () => {
    console.log('Server is running at http://127.0.0.1:3000');
});