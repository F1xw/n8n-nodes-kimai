import {Kimai} from "./Kimai.node";

test("smoke", () => {
    const node = new Kimai()
    expect(node.description.properties).toBeDefined()
})
