# Frontend Mentor - Intro component with sign up form solution

This is a solution to the [Intro component with sign up form challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/intro-component-with-signup-form-5cf91bd49edda32581d28fd1). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the site depending on their device's screen size
- See hover states for all interactive elements on the page
- Receive an error message when the `form` is submitted if:
  - Any `input` field is empty. The message for this error should say *"[Field Name] cannot be empty"*
  - The email address is not formatted correctly (i.e. a correct email address should have this structure: `name@host.tld`). The message for this error should say *"Looks like this is not an email"*

### Screenshot

![peview](Screenshot_26-6-2026_21451_-1.jpeg)


## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- Desktop-first workflow
- [React](https://reactjs.org/) - JS library
- [Next.js](https://nextjs.org/) - React framework


### What I learned
i learned more about if and else statements and how to use them appropriately.

```html
<div class="field-group">
  <input type="text" id="firstName" placeholder="First Name">
</div>
```
```css
.right{
  display: block;
  height: 100%;
  width: 35%;
  margin: auto 10% auto 5%;
}
```
```js
e.preventDefault();
    
const inputs = [first, last, email, pass];

if (isFormValid) {
  alert("Success! All fields are filled out correctly.");
  form.reset();
}
```

### Continued development

i will still focus more on interactivity and responsiveness.



