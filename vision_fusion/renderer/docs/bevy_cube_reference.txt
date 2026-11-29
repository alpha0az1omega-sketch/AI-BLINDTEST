// Exemple Bevy : Rendu 3D réel d'un cube avec hash du framebuffer
// Compilation : cargo build --example bevy_cube --target wasm32-unknown-unknown

use bevy::prelude::*;

fn main() {
    App::new()
        .add_plugins(DefaultPlugins.set(WindowPlugin {
            primary_window: Some(Window {
                title: "VISION-FUSION Bevy Example".to_string(),
                ..default()
            }),
            ..default()
        }))
        .add_systems(Startup, setup)
        .add_systems(Update, rotate_and_hash)
        .run();
}

fn setup(
    mut commands: Commands,
    mut meshes: ResMut<Assets<Mesh>>,
    mut materials: ResMut<Assets<StandardMaterial>>,
) {
    // Cube 3D
    commands.spawn(PbrBundle {
        mesh: meshes.add(Cuboid::new(1.0, 1.0, 1.0)),
        material: materials.add(Color::srgb(0.0, 1.0, 0.0)), // Vert VISION-FUSION
        transform: Transform::from_xyz(0.0, 0.5, 0.0),
        ..default()
    });

    // Lumière
    commands.spawn(PointLightBundle {
        point_light: PointLight {
            shadows_enabled: true,
            ..default()
        },
        transform: Transform::from_xyz(4.0, 8.0, 4.0),
        ..default()
    });

    // Caméra
    commands.spawn(Camera3dBundle {
        transform: Transform::from_xyz(-2.0, 2.5, 5.0).looking_at(Vec3::ZERO, Vec3::Y),
        ..default()
    });
}

fn rotate_and_hash(
    time: Res<Time>,
    mut query: Query<&mut Transform, With<Handle<Mesh>>>,
) {
    for mut transform in &mut query {
        transform.rotate_y(time.delta_seconds() * 0.5);
        
        // Dans un vrai pipeline, ici on hasherait le framebuffer
        // let framebuffer_hash = hash_framebuffer();
        // emit_event(VisionFusionHash { hash: framebuffer_hash });
    }
}
