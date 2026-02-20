var express = require("express");
var parseurl = require("parseurl");
var session = require("express-session");
var app = express();
app.use(
  session({
    secret: "abcd",
    resave: false,
    saveUninitialized: true,
  })
);
app.use(function (req, res, next) {
  if (!req.session.views) {
    req.session.views = {};
  }
  next();
});
app.get("/foo", function (req, res) {
  req.session.views["/foo"] = (req.session.views["/foo"] || 0) + 1;
  res.send("you viewed this page " + req.session.views["/foo"] + " times");
  console.log(req.session.views);
});
app.get("/bar", function (req, res) {
  req.session.views["/bar"] = (req.session.views["/bar"] || 0) + 1;
  res.send("you viewed this page " + req.session.views["/bar"] + " times");
  console.log(req.session.views);
});
app.use(function (req, res) {
  req.session.views["404"] = (req.session.views["404"] || 0) + 1;
  res.send("this page doesn't exist 404 :( " + req.session.views["404"] + " times");
  console.log(req.session.views);
});
app.listen(3000);
console.log("Listening on http://localhost:3000");