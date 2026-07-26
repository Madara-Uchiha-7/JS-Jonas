// "JS container" has all the different pieces that are necessary to exectue
// js code.
// Heart of JS is its engine.
// This "JS Engine", "Web API", "Callback Queue" comes under "JS Container".
// "Heap" and "Call Stack" comes under "JS Engine".
// "Call stack" is where is code is executed.
// "Heap" is where objects are stored in the memory.
// JS has only 1 thread of execution. That is, it can run only
// one task at a time.
// "Web API":
// DOM, Timers Fetch APIS. These are not part of JS Engine.
// "Callback Queue" : All ready to be executed callback functions.
// Once whole "Call Stack" is empty then "Event Loop" takes callbacks from the "Callback
// Queue" and puts then in call stack to execute them.
// When "Event Loop" takes the 1st callback from the "Callback Queue",
// and put it in the "Call Stack", it is called as the "Event Loop Tick".
// Callbacks of the Pormises will not be registered in the "Callback Queue".
// They have a special queue for themselves called "Microtasks Queue".
// This one have as priority over the "Callback Queue".
// "Event Loop" will run all the "Microtasks Queue" tasks before going to
// "Callback Queue".
// If Our Promise is calling another Promise then that is again put into
// "Microtasks Queue" which will also run first before "Callback Queue".
// So this can cause issue to "Callback Queue" if the primises are taking
// big time to run.
// The Callback "Queue will" example for 5 and 10 second. Please check the next
// lecture code.
