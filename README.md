# MakeSpec

**Describe a project. Get a build plan.**

MakeSpec turns a plain-English project idea ("a desk lamp that dims when it gets dark", "a weather station for my balcony") into a complete build plan you can work from:

- a **parts list** that separates what you already have from what you need to buy
- **tools, materials and step-by-step instructions**, each step with its own blueprint-style picture
- a **3D model** you can spin around, pull apart (exploded view) and download, with a **fitted printable enclosure**
- a **circuit diagram** and **starter code** for projects with electronics
- **safety notes** and open questions to think about before you start

It runs entirely in your web browser. There is nothing to install and no account to create.

---

## Quick start

1. **Get a free API key.** MakeSpec uses Google's Gemini AI. Go to [Google AI Studio](https://aistudio.google.com/apikey), sign in with a Google account and create a key.
2. **Open the MakeSpec website** (linked from this repository's About box).
3. **Paste your key** into the *API key* box. It is saved in your browser only.
4. **Describe your project.** Only the idea is required. The more you say about size, style and features, the better the result. Tell it what parts you already own and your skill level, and it will tailor the plan.
5. Press **Generate spec**. A detailed plan can take a minute or two, but you don't have to wait for the end: the parts list, 3D shapes, tools and steps appear on the page as the AI writes them, so you can already read and rotate what is there.
6. Not quite right? Use **Request Changes** ("make it smaller", "use an Arduino instead", "no 3D printer") and the whole plan updates, including the 3D model, circuit and code.

---

## What you get

### Parts, tools and steps
Parts are marked *Have* or *Need* based on what you told it you own. Instructions are ordered and come with time estimates. Every step that builds something has a blueprint-style picture: the pieces for that step in colour, everything already built faded, and dimension lines in millimetres. Wiring steps show the circuit instead. At the bottom there is a **Finished build** sheet with front, top, side and isometric views and a numbered exploded drawing. Any picture can be saved as a PNG.

### 3D model
- Spin, zoom and pan the model. Hover a part to see its size, click it to isolate it.
- **Exploded view** spaces the parts out along the direction they fit together, with guide lines and labels, like an assembly diagram.
- **Build timeline:** switch from *3D model* to *Build timeline* and drag the slider. The model is built up one step at a time, the parts added in that step are highlighted and fly into place, and the step's instructions show over the model. **Play all** plays the whole build, and **Video: step** / **Video: all steps** save it as a `.webm` video with the step captions on it. Tricky steps (like balancing the centre of gravity) also play a **demonstration**: labels, arrows and a hand showing exactly what to do.
- Parts are split into **parts to print** and **visual-only components** (things you buy or already own).
- **Downloads:**
  - Printable parts as **STL** files (one at a time, as one assembly, or a zip). They come out flat on the print bed, ready for a slicer.
  - The **whole model** (every part, with colours) as **.glb** or **.obj**, for Blender, Fusion, 3D viewers, or a quick look on a phone.

### Enclosure (merged from Enclosure Generator)
Under the 3D model, the **Enclosure** section fits a printable two-part case around the parts you can see.

- It measures the real sizes and positions of your parts, then builds a **base and lid** with a gap you choose, **screw posts with lid screws**, and **standoffs** that hold circuit boards off the floor.
- **Openings are found for you** where connectors (USB, jacks), buttons, LEDs and displays reach the edge. Untick any you don't want.
- You **see it in the 3D model** (and in the exploded view) with **width, depth and height marked on it**, plus a table showing the closest wall for each part, a print-bed check and a rough plastic weight.
- The case is added to the parts list, the **Parts to print** cards, and the STL / GLB / OBJ downloads. **Download OpenSCAD (.scad)** gives an editable version built from the same numbers.
- It is saved in your `.spec` file, and refitted automatically when you use **Request Changes**.

### Circuit and code
For projects with electronics you also get a wiring diagram, a connection table, per-part pinouts and a complete starter program whose pin names match the circuit.

The circuit can be shown as a proper schematic with **[WireFrame](https://github.com/Ed13S/WireFrame)**, a free schematic editor:
- **Open in WireFrame** opens it as a new project you can edit and simulate.
- **Download .wire file** saves it as a WireFrame file.
- **Copy for WireFrame** copies it so you can paste it into WireFrame's AI Assistant.

### Saving your work
**Save project (.spec)** downloads everything (your inputs, the plan, the 3D model data, your change history) as a single `.spec` file. **Open project (`.spec`)** loads it back later or on another computer.

**Older designs:** projects saved with an earlier version open fine. If they are missing the detailed 3D model, step pictures, circuit or code, a banner offers **Add them with AI**. It keeps your parts list, tools and instructions exactly as they are and only adds what is missing. Designs saved without any positions are also laid out neatly in the 3D view automatically.

<img width="2140" height="1484" alt="81298edbf3929075bbc1bbf44fab0210d10c037a2f8a12ff1907d7f71eba7f94" src="https://github.com/user-attachments/assets/e1ad33b9-09c4-4f20-82d5-a3f9b22a0dca" />
<img width="1698" height="1490" alt="image" src="https://github.com/user-attachments/assets/b9358f6d-a840-4199-9451-518baca38319" />
<img width="1434" height="1486" alt="f76d785a4202eef6b384f27963c08eb763b5e1f3a6a50a0d0243a5dd1b05d761" src="https://github.com/user-attachments/assets/89a45bd6-2705-4c70-9eca-0639f1e5161c" />
<img width="2230" height="1484" alt="e1bb2f621aa74a84d7c947064d259dbc167965e7f64c705dcf40c9cfd7b20104" src="https://github.com/user-attachments/assets/3d6c76ff-45b7-47d7-b512-776430f7d8ad" />

---

## Good to know

- **Check the AI's work.** Plans are generated by AI and can contain mistakes. Always check wiring against the datasheets before powering anything, and follow the safety notes, especially for mains voltage, batteries and heat.
- **Your key stays with you.** It is stored in your browser's local storage and sent only to Google (or OpenRouter, if you use that). There is no MakeSpec server. Anyone using the same browser profile on the same computer can see it, so don't use MakeSpec with your key on a shared computer.
- **Several people on one computer?** Use the *Active Account Profile* menu to keep separate keys apart.
- **Gemini busy or rate-limited?** Add an optional [OpenRouter](https://openrouter.ai/keys) key and MakeSpec falls back to it automatically.
- **Keep the tab open while it generates.** Closing or refreshing the page stops it. You can switch to another tab or window, and if you allow notifications, MakeSpec tells you when the plan is ready.
- **Big projects take longer.** The detailed 3D model makes the AI's answer larger, so complex builds can take a couple of minutes.
- **Mac app:** [Download MakeSpec for Mac](https://github.com/Ed13S/MakeSpec/releases/latest/download/MakeSpec.dmg). Open it, drag MakeSpec into Applications, then run `xattr -cr /Applications/MakeSpec.app` in Terminal once (the app is not signed by Apple) and open it. Double-clicking a `.spec` file opens it in the app. It still needs an internet connection for the AI.
- **Google Drive:** on the website you can save your projects to your own Google Drive and open them again from any device with **Save to Google Drive** and **Open from Google Drive**. MakeSpec can only see files it saved itself.
- **Use a modern browser** (recent Chrome, Edge, Firefox or Safari) with WebGL, which the 3D view needs.

---

## Feedback and ideas

Found a bug or have an idea? Suggestions are welcome: [open an issue](https://github.com/Ed13S/makespec/issues) or send a pull request. Changes are only ever merged by the owner.

---

<!-- more-tools:start -->
## More free tools

Everything below runs in your browser with nothing to install. My main site is <https://ed13s.github.io/>.

| Tool | What it does |
|---|---|
| [MakeSpec](https://ed13s.github.io/MakeSpec/) | Turn a project idea into a build plan, 3D model, circuit and code |
| [WireFrame](https://ed13s.github.io/WireFrame/) | Circuit editor with a breadboard view and simulator |
| [ONYX](https://ed13s.github.io/ONYX/) | Study vault with notes, equations, mind maps and an AI tutor |
| [CAS-OS](https://ed13s.github.io/cas-os/) | TI-Nspire-style calculator in the browser |
| [Parts Generator](https://ed13s.github.io/Parts-Generator/) | Make Fritzing and KiCad parts from a description |
| [Part Doctor](https://ed13s.github.io/doc/) | Check and repair Fritzing parts |
| [Enclosure Generator](https://ed13s.github.io/Enclosure-Generator/) | AI-made 3D-printable cases |
| [Exam Timer](https://ed13s.github.io/Exam-Timer/) | Reading and writing time countdown |
<!-- more-tools:end -->

## Licence

MakeSpec is free to use on its website, but it is **not open source**. You may use it online and read the code, and you may suggest improvements. You may not copy, download, modify, host or reuse it. See [LICENSE](LICENSE) for the full terms.

---

More details about version 3 can be found [here](https://ed13s.github.io/post.html?p=makespec-updates).
