const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));

// View engine setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Routes
app.get('/', (req, res) => {
    res.render('index', {
        title: 'CEYPA VISION - İnşaat, Gayrimenkul, İç Mimarlık ve Kentsel Dönüşüm',
        description: 'Ceypa Vision, İzmir\'de inşaat, gayrimenkul, iç mimarlık ve kentsel dönüşüm hizmetleri sunan profesyonel firmadır.',
        keywords: 'ceypa vision, inşaat izmir, iç mimarlık, kentsel dönüşüm, mobilya mutfak, gayrimenkul izmir'
    });
});

app.get('/hakkimizda', (req, res) => {
    res.render('about', {
        title: 'Hakkımızda - CEYPA VISION',
        description: 'Ceypa Vision olarak İzmir\'de kaliteli ve güvenilir inşaat hizmetleri sunuyoruz.'
    });
});

app.get('/hizmetler/:service?', (req, res) => {
    const service = req.params.service || 'hepsi';
    res.render('services', {
        title: 'Hizmetlerimiz - CEYPA VISION',
        description: 'İnşaat, İç Mimarlık, Kentsel Dönüşüm, Mobilya & Mutfak hizmetlerimiz',
        activeService: service
    });
});

app.get('/portfolio', (req, res) => {
    res.render('portfolio', {
        title: 'Portföy - CEYPA VISION',
        description: 'Tamamladığımız projeler ve referans çalışmalarımız'
    });
});

app.get('/iletisim', (req, res) => {
    res.render('contact', {
        title: 'İletişim - CEYPA VISION',
        description: 'Bize ulaşın, size yardımcı olalım',
        address: 'Vali Rahmi Bey Mah. Menderes CD. NO:59/1 Buca/İzmir',
        phone: '444 04 03'
    });
});

// Contact form submission
app.post('/api/contact', (req, res) => {
    const { name, email, phone, message } = req.body;

    // TODO: Add email sending logic here
    console.log('Contact form submission:', { name, email, phone, message });

    res.json({ success: true, message: 'Mesajınız alındı. En kısa sürede sizinle iletişime geçeceğiz.' });
});

// Admin routes (basic authentication needed)
app.get('/admin', (req, res) => {
    res.render('admin/login', {
        title: 'Admin Paneli - Giriş'
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).render('404', {
        title: 'Sayfa Bulunamadı - CEYPA VISION'
    });
});

// Error handler
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send('Bir hata oluştu!');
});

app.listen(PORT, () => {
    console.log(`Ceypa Vision website running on http://localhost:${PORT}`);
});
