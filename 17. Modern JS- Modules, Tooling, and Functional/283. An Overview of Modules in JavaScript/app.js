//* Module:
//. A module is a reusable piece of code that encapsulates implementation details of a certain part of our project.
//. Now that sounds a bit like a function or even a class, but the difference is that a module is usually a standalone file.
//. Now that's not always the case, but normally when we think of a module we think of a separate file.
//. Module always contains some code. But it can also have imports and exports. So with exports, as the name says,
//. we can export values out of a module for example, simple values or even entire functions.
//. And whatever we export from a module is called the public API. So this is just like classes
//. where we can also expose a public API for other codes to consume. Now, in the case of modules,
//. this public API is actually consumed by importing values into a module.
//. And these other modules from which we import are then called dependencies of the importing module.
//- Advantages:
//. 1. Compose software :-> Small building blocks we create and it will make a big and complex software.
//. 2. Isolate Components :-> Each module can be developed by independent developer without worring about the whole codebase.
//. 3. Abstract Code :-> Implement low level code in modules and import these abstractions into other modules.
//. 4. Organized Code :-> Modules naturally lead to a more organized codebase.
//. 5. Reusable code :-> Finally modules allow us to easily reuse the same code in a project and even across multiple projects.

//. As of ES6, JS has a build in module system.
//. One module is stored in one file.
//- There is difference in Module file and JS script file.
//- 1. The first difference is that in modules, all top level variables are scooped to the module.
//-   So basically variables are private to the module by default. And the only way an outside module can access
//-   a value that's inside of a module is by exporting that value. But if we don't export,
//-   then no one from the outside can see the variable.
//-   Now in scripts, on the other hand, all top level variables are always global and we saw that in the map d project, remember?
//-   And this can lead to problems like global namespace pollution, where multiple scripts try to declare variables
//-   with the same name and then these variables collide.

//- 2. Next ES modules are always executed in strict mode while scripts on the other hand are executed in sloppy mode by default.
//.   So with modules, there is no more need to manually declare strict mode. Also the disc keyword is always undefined
//.   at the top level while in scripts it points at the window object.

//- 3. We can export and import values between them using this ES6 import and exports syntax.
//-   In regular scripts, importing and exporting values is just completely impossible.

//- 4. Import and exports can only happen at the top level i.e. outside of the scope of functions, if-else..etc.
//-   Also all imports are hoisted. So no matter where in a code
//-   you're importing values, it's like the import statement will be moved to the top of the file.
//-   So in practice importing values is always the first thing that happens in a module.

//- 5. Now, in order to link a module to an HTML file, we need to use the script tag with the type attribute set to module,
//-   instead of just a plain script tag.
//-   E.g.:
//-   <script type = "module"></<script>

//- 6. About downloading the module files themselves, this always automatically happens in an asynchronous way.
//-   And this is true for a module loaded  from HTML as well as for modules that are loaded by importing one module into another
//-   using the import syntax. Now regular scripts on the other hand are downloaded by default in a blocking synchronous way,
//-   unless we use the async or differ attributes on the script tag.

/*
- Lets see the example:

- Assume that we are in the index.js:
. import {rand} from './math.js';
. import {showDice} from './dom.js';
. const dice = rand(1, 6, 2);
. showDice(dice);

- So here we're importing a value called rent from the math.js module and show dies from the dumb.jsmodule.
- Now, as always, when a piece of code is executed, the first step is to parse that code.
- But remember that parsing basically means to just read the code, but without executing it. And this is the moment
- in which imports are hoisted. And in fact, the whole process of importing modules happens before the code in the main module
- is actually executed. So in this example, the index.js module imports, the dom and math modules in synchronous way.
- What that means is that only after all imported modules have been downloaded and executed, the main index.js module
- will finally be executed as well.
- Modules Importing happens in a synchronous way and Modules downloading happens in an asynchronous way.
- Exported values are not copied to imports. Import is basically just a reference to the export at value like a pointer.
- So, this connection is actually a live connection. So when the value changes in the exporting module,
- then the same value also changes in the importing module.

- Process of importing module:

Start:
┌──────────────────────────────────────┐
│                                      │
│           Parsing of index.js        │
│                                      │
└──────────────────────────────────────┘

Then:
┌──────────────────────────────────────┐
│                                      │
│      Async downloading math.js       │
│                                      │
└──────────────────────────────────────┘
┌──────────────────────────────────────┐
│                 And                  │
│       Async downloading dom.js       │
│                                      │
└──────────────────────────────────────┘

Then:
┌──────────────────────────────────────┐
│                                      │
│  Linking imports to math.js exports  │
│                                      │
└──────────────────────────────────────┘
┌──────────────────────────────────────┐
│              And                     │
│  Linking imports to dom.js exports   │
│                                      │
└──────────────────────────────────────┘

Below 2 will happen at the same time:
┌──────────────────────────────────────┐
│                                      │
│         Execution Of math.js         │
│                                      │
└──────────────────────────────────────┘
┌──────────────────────────────────────┐
│                And                   │
│         Execution Of dom.js          │
│                                      │
└──────────────────────────────────────┘

Final step:
┌──────────────────────────────────────┐
│                                      │
│        Execution Of index.js         │
│                                      │
└──────────────────────────────────────┘


- If we only export and import values outside of any code that needs to be executed, 
- only then engine can know all the imports and exports during the parsing phase.
- So while the code is still being read before being executed. Now, if we were allowed to import a module inside of a function,
- then that function would first have to be executed before the import code happened. And so in that case, modules 
- could not be imported in a synchronous way. So the importing module would have to be executed first.
- But you might ask why do we actually want modules to be loaded in a synchronous way?
- Isn't synchronous bad? Well, the answer is that this is the easiest way in which we can do things like bundling and dead code elimination.
- So basically deleting code that's actually not even necessary. This is very important in large projects
- with hundreds of modules and that includes third party modules from which we usually only want a small piece
- and not the entire module.
*/
