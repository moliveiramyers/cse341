const call1 = async (req, res) => {

    res.send('server running');

};
const call2 = async (req, res) => {

    res.send('server running 2');

};

export { call1, call2 };