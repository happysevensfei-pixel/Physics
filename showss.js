
var groundf = Matter.Bodies.rectangle(100, (window.innerHeight / 2) + 200, 10000, 20, {
    restitution: 1,
    //静止
    isStatic: true,
    friction: 0.8, // 增大地面摩擦系数
    frictionAir: 0,
    render: {
        fillStyle: '#6d6d6dff'
    }
});
Matter.World.add(world, groundf);

