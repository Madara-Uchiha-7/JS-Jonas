// We divide our projects to multiple modules.
// These modules can share the data between them and can make data more organized.
// We can also include the 3rd party module in our code.
// There are thousands of open source modules that are called pacakags.
// These packages are shared by the devs on the npm repository.
// e.g. react framework, JQuery, Leaflet.. etc
// npm: Node Package Manager.
// This was originally developed together with node Js and for the node Js
// However, NPM has established itself as a go to repository for all kinds of packages
// in modern JS development.
// To download, share and use these packages we need to install NPM software to our computer.
// This is just a simple command line interface that allows us to do all that.
//
// Once whole modules are completed by developers by writing code,
// that all modules means whole project needs to go through the build process where one big final JS bundle is built.
// Then we deploy that bundle which we will deploy to our web server for production.
// This build process has 2 imp steps:
// 1. Building: We bundle all the modules together in one big file, this is a pretty complex process which can eliminate unused code
// and compress our code as well.
// 2. Transpilling/polyfilling: Converts all JS syntax and features back to old ES5 syntax.
//    So older browser can understand the code without breaking. This is usually done by the tool called Babel.
//    We will do this. To do this we will use build tool called parcel. These are called JS bundlers because
//    they take our raw code and transform it into a JavaScript bundle. These tools are also available on NPM.
//
