<!-- getElementById -->
This is working by id which is unique attribute

<!-- getElementsByClassName -->
This is working by class which is selected all elements with specific name

<!-- querySelector -->
This is selected the first element that might be any kind of selector link(class; id;)

<!-- querySelectorAll -->
This is selected mulitple element that might be any kind of selector

<!-- How do you **create and insert a new element into the DOM**? -->
Firstly- createElement by tag name
second- add attribute link(innerText; innerHTML);
lastly- close with appendChild

<!-- What is **Event Bubbling** and how does it work? -->
Bubbling means actions or interaction of element which is selected by tag and making eventListener with function.

<!-- What is **Event Delegation** in JavaScript? Why is it useful? -->
Event delegation is a process which is attach a single event listener to a parent element instead of adding listeners to multiple child elements.
Useful-- It improves performance cause of add a single event listener to a parent element when you have many child elements and Cleaner code


<!-- What is the difference between **preventDefault() and stopPropagation()** methods? -->
preventDefault is stop default loading action and event works perfectly

stopPropagation is stop event from bubbling and does not stop the default action.