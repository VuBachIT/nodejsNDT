let express = require("express")
let app = express()

app.use(express.static(__dirname + '/public'))

app.set("view engine", "ejs")
app.set("views", __dirname + "/views")

let bodyParser = require('body-parser')
app.use(bodyParser.json())
app.use(bodyParser.urlencoded({ extended: false }))

app.get('/', (req, res) => {
    res.render('index',{head : 'Trang Chủ'})
})

app.get('/about', (req, res) => {
    res.render('about',{head : 'Giới Thiệu'})
})

app.get('/contact', (req, res) => {
    res.render('contact',{head : 'Liên Hệ'})
})

app.get('/:page', (req, res) => {
    let page = req.params.page
    console.log(page)
    let title = {
        'mt':'Kiểm Tra Từ Tính',
        'ut':'Kiểm Tra Siêu Âm',
        'pt':'Kiểm Tra Thẩm Thấu Lỏng',
        'et':'Kiểm Tra Dòng Điện Xoáy',
        'rt':'Kiểm Tra Chụp Ảnh Bức Xạ',
        'edu':'Đào Tạo NDT Bậc 2'
    }
    res.render('service',{service : page, head : title[page]})
})

app.set('port', process.env.PORT || 3000);
app.listen(app.get('port'), () => {
    console.log(`Server is running at port ${app.get('port')}`)
})