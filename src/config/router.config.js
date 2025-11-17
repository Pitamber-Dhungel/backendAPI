const router=require("express").Router();
const authRouter=require("../modules/auth/auth.router.js");
const homeRouter=require("../modules/home/home.router.js");

// prefix /api/v1
router.get('/',(req,res,next)=>{
    res.json({
        data:"hello world",
        message:"success",
        status:"ok",
        options:null
    });
})

router.get('/upcoming-classes',(req,res,next)=>{
    res.json({
        data:{
            title:"Find Our Upcoming Class Shedule Here",
            subtitle:"Feel free to browse through our courses and their timings.",
            courses:[
                {
                    title:"java training package",
                    image:"https://broadwayinfosys.com/uploads/courses/13661733813320.jpg",
                    duration:"3 months",
                    upcomingClasses:[
                        {
                            date:"202-11-01",
                            time:"10:00 AM - 12:00 PM"
                        },
                        {
                            date:"202-11-01",
                            time:"10:00 AM - 12:00 PM"
                        },
                        {
                            date:"202-11-01",
                            time:"10:00 AM - 12:00 PM"
                        },
                        {
                            date:"202-11-01",
                            time:"10:00 AM - 12:00 PM"
                        }
                    ]
                }
            ]
        },
        message:"Upcoming Classes List",
        status:"ok",
        options:null
    });
})

router.use('/auth',authRouter);
router.use('/home',homeRouter);
module.exports=router;