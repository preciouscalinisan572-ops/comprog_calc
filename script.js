let display=document.getElementById("display");
let input="";
let values={length:2,width:2,height:2};

function num(n){input+=n;display.innerText=input;}
function dot(){input+=".";display.innerText=input;}
function del(){input=input.slice(0,-1);display.innerText=input;}

function set(type){
    values[type]=parseFloat(input)||1;
    input="";
    display.innerText=type+" set";
}

function calc(){
    let volume=values.length*values.width*values.height;
    display.innerText=volume.toFixed(2)+" units³";
    draw();
}

/* THREE JS */
let scene=new THREE.Scene();
let camera=new THREE.PerspectiveCamera(75,600/500,0.1,1000);
let renderer=new THREE.WebGLRenderer({antialias:true});
renderer.setSize(600,500);
document.getElementById("viewer").appendChild(renderer.domElement);

let controls=new THREE.OrbitControls(camera,renderer.domElement);
camera.position.set(4,4,6);

let light=new THREE.PointLight(0xffffff,1);
light.position.set(10,10,10);
scene.add(light);

function draw(){
    scene.clear();
    scene.add(light);

    let group=new THREE.Group();

    for(let i=0;i<20;i++){
        let geo=new THREE.DodecahedronGeometry(Math.random()*0.4+0.2);

        let mat=new THREE.MeshPhongMaterial({
            color:0xffffff,
            transparent:true,
            opacity:0.3
        });

        let mesh=new THREE.Mesh(geo,mat);

        mesh.position.set(
            (Math.random()-0.5)*values.length,
            (Math.random()-0.5)*values.height,
            (Math.random()-0.5)*values.width
        );

        group.add(mesh);
    }

    let box=new THREE.BoxGeometry(values.length,values.height,values.width);
    let wire=new THREE.MeshBasicMaterial({color:0xffff00,wireframe:true});
    group.add(new THREE.Mesh(box,wire));

    scene.add(group);
    animate();
}

function animate(){
    requestAnimationFrame(animate);
    controls.update();
    renderer.render(scene,camera);
}