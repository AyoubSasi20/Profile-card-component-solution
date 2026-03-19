# Frontend Mentor - Profile card component solution

This is a solution to the [Profile card component challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/profile-card-component-cfArpWshJ). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
- [Author](#author)

## Overview

### The challenge

- Build out the project to the designs provided
- Ensure the layout adapts to different screen sizes

### Screenshot

![](./public/Desktop-view.png)
![](./public/Mobile-view.png)

### Links

- Solution URL: ([ Frontend Mentor solution URL](https://www.frontendmentor.io/solutions/profile-card-component-solution-fqt_FuaEke))
- Live Site URL: ([live site URL](https://ayoubsasi20.github.io/Profile-card-component-solution/))

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- Mobile-first workflow
- [React](https://reactjs.org/) - JS library
- [Vite](https://vitejs.dev/) - Frontend Tooling

### What I learned

This project was an excellent exercise in CSS positioning and background manipulation. Here are a few key techniques I implemented:

**1. Dual Background Patterns:**
I learned how to apply multiple background images to a single element (`body`) and position them accurately at opposite ends of the screen using viewport units (`vw` and `vh`).

```css
body {
  background-image:
    url("./assets/images/bg-pattern-top.svg"),
    url("./assets/images/bg-pattern-bottom.svg");
  background-position:
    right 52vw bottom 50vh,
    left 48vw top 50vh;
}
```

**2 The Avatar Positioning Hack:**
Instead of using transform: translateY which leaves a ghost space behind the element, I used a negative margin-top to pull the avatar up between the card cover and the body, bringing the text content up smoothly with it.

```css
.avatar {
  border: 5px solid var(--White);
  margin-top: -50px; /* Seamless overlap without empty space */
}
```

3. Quick Responsive Scaling:
   For extremely small screens (like foldable phones or older devices), I utilized a quick scaling trick to fit the entire layout without rewriting all the paddings and font sizes.

```CSS
@media (max-width: 340px) {
  body {
    scale: 0.8;
  }
}
```

### Author

- Frontend Mentor - ([@AyoubSasi20](https://www.frontendmentor.io/profile/AyoubSasi20))
