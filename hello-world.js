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
                .teeth-label {
                    display: block;
                    margin-bottom: 0.5rem;
                }
                .teeth-fields input {
                    width: 4rem;
                    margin-right: 0.5rem;
                    margin-bottom: 0.5rem;
                }
            </style>
            <label for="chainrings">Number of front chainrings</label>
            <select id="chainrings" name="chainrings">
                <option value="1">1</option>
                <option value="2" selected>2</option>
                <option value="3">3</option>
            </select>
            <div id="chainring-teeth"></div>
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
            <div id="rear-teeth"></div>
        `;
        const chainringsSelect = shadow.getElementById('chainrings');
        const rearSpeedsSelect = shadow.getElementById('rear-speeds');
        this.chainringTeeth = shadow.getElementById('chainring-teeth');
        this.rearTeeth = shadow.getElementById('rear-teeth');
        chainringsSelect.addEventListener('change', () => {
            this.renderTeethFields(this.chainringTeeth, Number(chainringsSelect.value), 'Front chainring teeth');
        });
        rearSpeedsSelect.addEventListener('change', () => {
            this.renderTeethFields(this.rearTeeth, Number(rearSpeedsSelect.value), 'Rear cog teeth');
        });
        this.renderTeethFields(this.chainringTeeth, Number(chainringsSelect.value), 'Front chainring teeth');
        this.renderTeethFields(this.rearTeeth, Number(rearSpeedsSelect.value), 'Rear cog teeth');
    }

    renderTeethFields(container, count, labelText) {
        container.innerHTML = '';
        const label = document.createElement('span');
        label.className = 'teeth-label';
        label.textContent = labelText;
        container.appendChild(label);
        const fields = document.createElement('div');
        fields.className = 'teeth-fields';
        for (let i = 1; i <= count; i++) {
            const input = document.createElement('input');
            input.type = 'number';
            input.min = '1';
            input.placeholder = 'teeth';
            input.setAttribute('aria-label', `${labelText} ${i}`);
            fields.appendChild(input);
        }
        container.appendChild(fields);
    }
}

customElements.define('hello-world', HelloWorld);
