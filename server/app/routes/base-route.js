import express from "express";


class BaseRoute {
    #router
    constructor() {
        this.#router = null
        if (new.target === BaseRoute) {
            throw new TypeError("Cannot construct an abstract class without a target")
        }
    }

    setRouter(router) {
        this.#router = router
    }

    useRoute() {
        throw new Error("Method useRoute() must be implemented")
    }

    getRouter() {
        return this.#router
    }

}

export { BaseRoute }