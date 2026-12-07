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
                label {
                    display: block;
                    margin-bottom: 0.5rem;
                }
                select {
                    display: block;
                    margin-bottom: 1rem;
                }
            </style>
            <label for="chainrings">Number of front chainrings</label>
            <select id="chainrings" name="chainrings">
                <option value="1">1</option>
                <option value="2" selected>2</option>
                <option value="3">3</option>
            </select>
            <label for="rear-speeds">Number of rear speeds</label>
            <select id="rear-speeds" name="rear-speeds">
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4</option>
                <option value="5">5</option>
                <option value="6">6</option>
                <option value="7">7</option>
                <option value="8">8</option>
                <option value="9">9</option>
                <option value="10">10</option>
                <option value="11" selected>11</option>
                <option value="12">12</option>
            </select>
        `;
    }
}

customElements.define('hello-world', HelloWorld);
