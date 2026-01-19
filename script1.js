// Destructure required creation methods and operators from the global rxjs object
const { fromEvent, Subject } = rxjs;
const { map, pipe } = rxjs.operators;

const emitButton = document.querySelector("button#emit");
const inputElement = document.querySelector("#value-input");
const subscribeButton = document.querySelector("button#subscribe");

const value$ = new Subject(b);

fromEvent(emitButton, "click").subscribe(() => {
  value$.next(inputElement.value);
});

fromEvent(subscribeButton, "click").subscribe(() => {
  console.log("New Subscription");
  value$.subscribe((value) => console.log(value));
});
