// Catalog built from the files in assets/images/products/. Each product's name and image come from the image FILENAME.
// Add a product: drop the image in assets/images/products/ and add a row. Row = [file, category, price MAD, salePrice|0, collection, limited, sizes]
// Prices and sizes are placeholders: confirm them before launch.
const FALLBACK='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="400" height="500"><rect width="400" height="500" fill="#1a0000"/><text x="200" y="260" fill="#e31b23" font-size="40" text-anchor="middle" font-family="sans-serif">WINNERS</text></svg>');
const DIR='assets/images/products/',S6=['S','M','L','XL','2XL'],ONE=['One Size'],SH=['38','39','40','41','42','43','44'];
const R=[
['biriya-winners.jpeg','caps',160,0,'Winners',0,ONE],
['black-end-white-tenu.jpeg','shirts',450,0,'Tenu',0,S6],
['black-hoodie-wac-logo.jpeg','hoodies',570,0,'WAC',0,S6],
['black-hoodie-wac.jpeg','hoodies',570,0,'WAC',0,S6],
['collection-black-wac.jpeg','jackets',850,0,'WAC',1,S6],
['cup-wac.jpeg','accessories',149,0,'WAC',0,ONE],
['everytheng-winners.jpeg','jackets',650,0,'Winners',0,S6],
['red-hoodie-wac-logo.jpeg','hoodies',570,0,'WAC',0,S6],
['red-tenu-wac.jpeg','shirts',450,0,'Tenu',1,S6],
['red-tshirt.jpeg','shirts',270,0,'Essentials',0,S6],
['scarfs-winners.jpeg','scarves',180,0,'Winners',0,ONE],
['slipper-wac.jpg','shoes',180,0,'WAC',0,SH],
['tenu-wac.jpeg','shirts',450,0,'Tenu',1,S6],
['tshirt-winners.jpeg','shirts',370,0,'Winners',0,S6],
['virtus-winners.jpeg','scarves',180,0,'Winners',0,ONE],
['white-tenu-wac.jpeg','shirts',450,0,'Tenu',0,S6]];
const products=R.map(([file,category,price,sale,collection,limited,sizes],i)=>{const name=file.replace(/\.[^.]+$/,'').split('-').map(w=>w[0].toUpperCase()+w.slice(1)).join(' ');const images=[DIR+file];return{id:i+1,name,category,price,salePrice:sale||null,currency:'MAD',collection,limited:!!limited,available:true,sizes,featured:i%2==0||!!limited,images,image:images[0],description:`${name} — ${collection} collection. Exclusive piece from the Winners Collection, Casablanca.`}});
