'use strict';

const btn = document.querySelector('.btn-country');
const countriesContainer = document.querySelector('.countries');
const imgContainer = document.querySelector('.images');

// NEW COUNTRIES API URL (use instead of the URL shown in videos):
// https://restcountries.com/v2/name/portugal

// NEW REVERSE GEOCODING API URL (use instead of the URL shown in videos):
// https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}

///////////////////////////////////////

const renderCountry = function (data, className = '') {
    const html = `
     
        <article class="country ${className}">
          <img class="country__img" src=${data.flag} />
          <div class="country__data">
            <h3 class="country__name">${data.name}</h3>
            <h4 class="country__region">${data.region}</h4>
            <p class="country__row"><span>👫</span>${(+data.population / 1000000).toFixed(1)}M people</p>
            <p class="country__row"><span>🗣️</span>${data.languages[0].name}</p>
            <p class="country__row"><span>💰</span>${data.currencies[0].name}</p>
          </div>
        </article>
        `;

    countriesContainer.insertAdjacentHTML('beforeend', html);
    countriesContainer.style.opacity = 1;
}

/*
const getCountryAndNeighbour = function (country) {

    const request = new XMLHttpRequest();
    request.open('GET', `https://restcountries.com/v2/name/${country}`);
    request.send();

    request.addEventListener('load', function () {
        const data = JSON.parse(this.responseText)[0];

        renderCountry(data)
        
        const neighbour=data.borders?.[0];
        
        const request2=new XMLHttpRequest();
        request2.open('GET',`https://restcountries.com/v2/alpha/${neighbour}`)
        request2.send();

        request2.addEventListener('load',function(){
            const data2=JSON.parse(this.responseText);
            renderCountry(data2,'neighbour');
        });
        
    });


}

getCountryAndNeighbour('usa');

//callback hell: callback inside callback
setTimeout(()=>{
    console.log(1);
    setTimeout(()=>{
        console.log(2);
        setTimeout(()=>{
            console.log(3);
            setTimeout(()=>{
                console.log(4);
            },4000);
        },3000);
    },2000);
},1000);



*/

const renderError = function (msg) {
    countriesContainer.insertAdjacentText('beforeend', msg);

}

const getJson = function (url, msg = 'something went wrong') {
    return fetch(url)
        .then(response => {
            if (!response.ok)
                throw new Error(`${msg} ${response.status}`);

            return response.json()
        })
}

const getCountryData = function (country) {
    getJson(`https://restcountries.com/v2/name/${country}`, 'Country not found')
        .then(data => {
            renderCountry(data[1])

            const neighbour = data[1].borders?.[0];
            // const neighbour = 'asdkfj';

            if (!neighbour) throw new Error('No neighbour found');

            return getJson(`https://restcountries.com/v2/alpha/${neighbour}`, 'Neighbour not found')
        })
        .then(data => renderCountry(data, 'neighbour'))
        .catch(err => {
            renderError(err.message);
            console.log(err);
        })
        .finally(() => {
            countriesContainer.style.opacity = 1;
        }
        )
}



const whereAmI = function () {
    getPosition().then(pos => {
        const { latitude: lat, longitude: lng } = pos.coords;
        return fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}`)
    })


        .then(response => {
            if (!response.ok && response.status == 403) {
                console.log(`You are reloading it to fast please have some sabr`)
            }
            return response.json()
        })
        .then(data => {
            console.log(`You are in ${data.city}, ${data.countryName}`)
            console.log(data.countryCode)
            return fetch(`https://restcountries.com/v2/alpha/${data.countryCode}`)
                .then(res => {
                    if (!res.ok) console.log("Country not found");
                    return res.json();
                })
                .then(data => {
                    console.log(data);
                    renderCountry(data)
                })
                .catch(err => {
                    renderError(err.message);

                });
        })
        .catch(err => console.log(err.message));
}


btn.addEventListener('click', whereAmI);
// whereAmI( 52.508, 13.381 );
// whereAmI( -33.933, 18.474 );
// whereAmI( 19.037, 72.873);

// console.log("Test start");
// setTimeout(()=>(console.log("After 0 sec")),0);
// Promise.resolve("Resolved after 0").then(res=>console.log(res));
// Promise.resolve("Resolved 2").then(res=>{
//     //for(let i=0;i<1000000000;i++){}
//     console.log(res)});
// console.log('Test end');

// const lotteryPromise=new Promise(function(resolve,reject){
//     console.log('Lottery draw is happening');

//     setTimeout(()=>{
//     if(Math.random()<0.5){
//         resolve('You won');
//     }
//     else{
//         reject(new Error('You lost'));
//     }
// },2000);
// });

// lotteryPromise.then(res=>console.log(res)).catch(err=>console.error(err));

// const wait=function(seconds){
//     return new Promise(function(resolve){
//         setTimeout(resolve,seconds*1000);
//     });
// }

// wait(2).then(()=>{
//     console.log('I waited for 2 sec');
//     return wait(1);
// }).then(()=>{console.log('I waited for 1 sec')});


// setTimeout(()=>{
//     console.log(1);
//     setTimeout(()=>{
//         console.log(2);
//         setTimeout(()=>{
//             console.log(3);
//             setTimeout(()=>{
//                 console.log(4);
//             },4000);
//         },3000);
//     },2000);
// },1000);

// wait(1).then(()=>{
//     console.log('waited for 1 sed');
//     return wait(1);
// }).then(()=>{
//     console.log('waited for 2 sec');
//     return wait(1);
// }).then(()=>{
//     console.log('waited for 3 sec');

// });

// Promise.resolve('done').then((res)=>console.log(res));
// Promise.reject(new Error('errrr')).catch((err)=>console.log(err));

// navigator.geolocation.getCurrentPosition(position=>console.log(position),err=>console.error(err));
// console.log('gettting position');

const getPosition = function () {
    return new Promise(function (resolve, reject) {
        navigator.geolocation.getCurrentPosition(resolve, reject);
    })
}

// getPosition().then(pos=>console.log(pos));

//challenge 2
// const createImage = function (path) {
//     return new Promise(function (resolve, reject) {

//         const i = document.createElement('img');
//         i.src = path;
//         i.addEventListener('load', function () {
//             imgContainer.append(i);
//             resolve(i)
//         });

//         i.addEventListener('error', function () {
//             reject(new Error('Image not found'));
//         });
//     })
// }

// const wait = function (seconds) {
//     return new Promise(function (resolve) {
//         setTimeout(resolve, seconds * 1000);
//     });
// }

// let curImage;
// createImage('img/img-1.jpg')
// .then(i=>{
//     console.log('1 loaded');
//     curImage=i;
//     return wait(2);
// })
// .then(()=>{
//     curImage.style.display='none';
//     return createImage('img/img-2.jpg');
// })
// .then((img)=>{
//     curImage=img;
//     console.log('2 loaded');
//     return wait(2);
// })
// .then(()=>{
//     curImage.style.display='none';
// })
// .catch(err=>console.error(err));
// createImage('./img/img-2.jpg');
// createImage('./img/img-3.jpg');

const whereAmi=async function(){
    try{
    const pos=await getPosition();
    const {latitude:lat,longitude:lng}=pos.coords;

    const resGeo=await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}`);

    if(!resGeo.ok) throw new Error('Problem getting location');

    const dataGeo=await resGeo.json();
    // console.log(dataGeo);

    const res=await fetch(`https://restcountries.com/v2/name/${dataGeo.countryCode}`);

    if(!res.ok) throw new Error('Problem getting country');

    const data= await res.json();
    renderCountry(data[0]);

    return `You are in ${dataGeo.city}, ${dataGeo.country}`;
    }
    catch(error){
        console.error(error);
        renderError(` ${error.message}`);
        throw error;
    }
}


// console.log(1);
// const city=whereAmi();
// console.log(city);
// whereAmi().then(city=>console.log(`2:${city}`))
// .catch(err=>console.log(`2:${err}`)).finally(()=>console.log(3));


// (async function(){
//     try{
//     const city=await whereAmi();
//     console.log(city);
//     }
//     catch(error){
//         console.log(error);
//     }
//     console.log(3);
// })()


// try{
//     let x=1;
//     const y=2;
//     y=3;
// }
// catch(error){
//     alert(error.message);
// }

const get3Countries=async function(c1,c2,c3){
    try{
        // const data1=await getJson(`https://restcountries.com/v2/name/${c1}`);
        // const data2=await getJson(`https://restcountries.com/v2/name/${c2}`);
        // const data3=await getJson(`https://restcountries.com/v2/name/${c3}`);
        // console.log([data1[0].capital,data2[0].capital,data3[0].capital]);

        const data=await Promise.all([
            getJson(`https://restcountries.com/v2/name/${c1}`),
            getJson(`https://restcountries.com/v2/name/${c2}`),
            getJson(`https://restcountries.com/v2/name/${c3}`),
        ]);
        console.log(data.map(d=>d[0].capital));
    }   
    catch(error){
        console.error(error);
    }
};

// get3Countries('portugal','canada','tanzania');

// (async function(){
//     const res=await Promise.race([
//         getJson(`https://restcountries.com/v2/name/portugal`),
//         getJson(`https://restcountries.com/v2/name/canada`),
//         getJson(`https://restcountries.com/v2/name/tanzania`)
//     ]);
//     console.log(res[0]);
// })();

// const timeOut=function(sec){
//     return new Promise(function(_,reject){
//         setTimeout(function(){
//             reject(new Error('Request took too long!'));
//         },sec*1000);
//     })
// }

// Promise.race([
//     getJson(`https://restcountries.com/v2/name/canada`),
//     timeOut(1)
// ]).then(res=>console.log(res))
//   .catch(err=>console.error(err));


// Promise.allSettled([
//     Promise.resolve('Success'),
//     Promise.reject('Error'),
//     Promise.resolve('Success'),
// ]).then(res=>console.log(res))
// .catch(err=>console.error(err));

// Promise.all([
//     Promise.resolve('Success'),
//     Promise.reject('Error'),
//     Promise.resolve('Success'),
// ]).then(res=>console.log(res))
// .catch(err=>console.error(err));

// Promise.any([
//     Promise.resolve('Success'),
//     Promise.reject('Error'),
//     Promise.resolve('Success'),
// ]).then(res=>console.log(res))
// .catch(err=>console.error(err));

const createImage = function (path) {
    return new Promise(function (resolve, reject) {

        const i = document.createElement('img');
        i.src = path;
        i.addEventListener('load', function () {
            imgContainer.append(i);
            resolve(i)
        });

        i.addEventListener('error', function () {
            reject(new Error('Image not found'));
        });
    })
}

const wait = function (seconds) {
    return new Promise(function (resolve) {
        setTimeout(resolve, seconds * 1000);
    });
}


// const loadNPause=async function(path){
//     await new Promise(function(resolve,reject){
//         const i=document.createElement('img');
//         i.src=path;
//         i.addEventListener('load',function(){
//             imgContainer.append(i);
//             resolve(i);
//         })
//         i.addEventListener('error',function(){
//             reject(new Error('Image not found'));
//         })
//     });
// }

// const waiting=async function(seconds){
//     await new Promise(function(resolve,reject){
//         setTimeout(resolve,seconds*1000);
//     });
// }

// const loadAll=async function(arr){
//     const imgs=arr.map(a=>createImage(a));
//     console.log(imgs);
// }

// loadAll(['img/img-1.jpg', 'img/img-2.jpg', 'img/img-3.jpg']);

// loadNPause('img/img-1.jpg').then(waiting(20)).then(loadNPause('img/img-2.jpg')).then(waiting(2)).then(loadNPause('img/img-3.jpg'));

const loadNPause=async function(){
    try{
        let img=await createImage('img/img-1.jpg');
        console.log('Image 1 loaded');
        await wait(2);
        img.style.display='none';

        img=await createImage('img/img-2.jpg');
        console.log('Image 2 loaded');
        await wait(2);
        img.style.display='none';
    }
    catch(error){
        console.error(error);
    }
}

// loadNPause();

const loadAll=async function(imgArr){
    try{
        const imgs=imgArr.map(async img=>await createImage(img));
        const imgsEl=await Promise.all(imgs);
        console.log(imgsEl);
        imgsEl.forEach(img=>img.classList.add('parallel'));
    }
    catch(error){
        console.error(error);
    }
}

loadAll(['img/img-1.jpg', 'img/img-2.jpg', 'img/img-3.jpg']);