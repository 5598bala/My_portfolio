# My_portfolio

## About

My portfolio covers my Python full-stack projects, technical skills, and education in AI and data science. It includes two interactive demos.

- **Autocraft** lets you request roadside assistance or fuel delivery, then accept and complete the request as a service provider.
- **Record editor** lets you add, edit, and delete records in the browser. Closing the demo clears the changes.

## Run locally

Open `index.html` in a browser. The site uses plain HTML, CSS, and JavaScript and needs no build step.

To serve it locally with Python, run the following command in the repository root and open [localhost on port 3000](http://localhost:3000).

```sh
python3 -m http.server 3000 --bind 127.0.0.1
```

## Update the site

Edit the page content in `index.html` and the project demos and social links in `portfolio.js`. The styles live in `style.css`, and `sphere.js` draws the animation around `balaji.jpg`.

The contact form opens a draft in the visitor’s email app. The visitor sends the message from there.
