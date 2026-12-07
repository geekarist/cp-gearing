class HelloWorld extends HTMLElement {
    constructor() {
        super();
        const shadow = this.attachShadow({ mode: 'open' });
        shadow.innerHTML = `
            <style>
                :host {
                    display: block;
                    font-family: sans-serif;
                }
                span {
                    font-size: 2rem;
                }
            </style>
            <span>Hello, World!</span>
        `;
    }
}

customElements.define('hello-world', HelloWorld);
