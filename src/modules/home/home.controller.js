class HomeController{
    homepage=(rew, res, next)=> {
        // Logic for home page
        res.json({
            data: null,
            message: 'Home page open successfully',
            status: 'ok',
            options: null
        });
    }
}
const homeController = new HomeController();
module.exports = homeController;