const cleanupService = {
    getRidFromProperties: (props, obj) => {
        const copy = structuredClone(obj)
        
        props.forEach(prop => {
            delete copy[prop]
        })
        
        return copy
    }
}
module.exports = cleanupService