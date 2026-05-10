animationSystem.cameraSpring.use 1
animationSystem.cameraSpring.amplitude 0.03/0.02/0.03
animationSystem.cameraSpring.zoomDamping 10/10/10
animationSystem.cameraSpring.stiffness 10/10/10
animationSystem.cameraSpring.move 2/2/2
animationSystem.cameraSpring.look 1/1
animationSystem.cameraSpring.fire 0/0/10

rem *** Animations ***
animationSystem.createAnimation Objects/Weapons/handheld/bf3_kh2002_eotech/Animations/1p/1p_KH2002_deploy.baf
animationSystem.createAnimation Objects/Weapons/handheld/bf3_kh2002_eotech/Animations/1p/1p_KH2002_fire.baf
animationManager.looping 0
animationManager.length 0.208333
animationSystem.createAnimation Objects/Weapons/handheld/bf3_kh2002_eotech/Animations/1p/1p_KH2002_RELOAD.baf
animationManager.length 4
animationSystem.createAnimation Objects/Weapons/handheld/bf3_kh2002_eotech/Animations/1p/1p_KH2002_run.baf
animationManager.length 0.634
animationSystem.createAnimation Objects/Weapons/handheld/bf3_kh2002_eotech/Animations/1p/1p_KH2002_sprint.baf
animationManager.length 0.634
animationSystem.createAnimation Objects/Weapons/handheld/bf3_kh2002_eotech/Animations/1p/1p_KH2002_stand.baf
animationSystem.createAnimation Objects/Weapons/handheld/bf3_kh2002_eotech/Animations/1p/1p_KH2002_tozoom.baf
animationManager.looping 0
animationManager.length 0.2
animationSystem.createAnimation Objects/Weapons/handheld/bf3_kh2002_eotech/Animations/1p/1p_KH2002_zoom_fire.baf
animationManager.looping 0
animationManager.length 0.208333
animationSystem.createAnimation Objects/Weapons/handheld/bf3_kh2002_eotech/Animations/1p/1p_KH2002_zoom_run.baf
animationManager.length 1.58
animationSystem.createAnimation Objects/Weapons/handheld/bf3_kh2002_eotech/Animations/1p/1p_KH2002_zoom_stand.baf

rem *** Bundles ***
animationSystem.createBundle deploy
animationBundle.isLooping 0
animationBundle.fadeInTime 0.001
animationBundle.fadeOutTime 0.3
animationBundle.addAnimation Objects/Weapons/handheld/bf3_kh2002_eotech/Animations/1p/1p_KH2002_deploy.baf

animationSystem.createBundle fire
animationBundle.isLooping 0
animationBundle.abruptPlayback 1
animationBundle.fadeInTime 0.001
animationBundle.fadeOutTime 0.05
animationBundle.addAnimation Objects/Weapons/handheld/bf3_kh2002_eotech/Animations/1p/1p_KH2002_fire.baf

animationSystem.createBundle reload
animationBundle.isLooping 0
animationBundle.fadeInTime 0 
animationBundle.fadeOutTime 0 
animationBundle.addAnimation Objects/Weapons/handheld/bf3_kh2002_eotech/Animations/1p/1p_KH2002_RELOAD.baf
animationBundle.addEvent effect:0


animationSystem.createBundle run
animationBundle.addAnimation Objects/Weapons/handheld/bf3_kh2002_eotech/Animations/1p/1p_KH2002_run.baf

animationSystem.createBundle sprint
animationBundle.fadeInTime 0.6
animationBundle.fadeOutTime 0.3
animationBundle.addAnimation Objects/Weapons/handheld/bf3_kh2002_eotech/Animations/1p/1p_KH2002_sprint.baf

animationSystem.createBundle still
animationBundle.addAnimation Objects/Weapons/handheld/bf3_kh2002_eotech/Animations/1p/1p_KH2002_stand.baf

animationSystem.createBundle zoom_fire
animationBundle.isLooping 0
animationBundle.abruptPlayback 1
animationBundle.fadeInTime 0.001
animationBundle.fadeOutTime 0
animationBundle.addAnimation Objects/Weapons/handheld/bf3_kh2002_eotech/Animations/1p/1p_KH2002_zoom_fire.baf

animationSystem.createBundle zoom_run
animationBundle.fadeOutTime 0.2
animationBundle.addAnimation Objects/Weapons/handheld/bf3_kh2002_eotech/Animations/1p/1p_KH2002_zoom_run.baf

animationSystem.createBundle zoom_still
animationBundle.addAnimation Objects/Weapons/handheld/bf3_kh2002_eotech/Animations/1p/1p_KH2002_zoom_stand.baf

animationSystem.createBundle zoomTransition
animationBundle.isLooping 0
animationBundle.fadeInTime 0
animationBundle.addAnimation Objects/Weapons/handheld/bf3_kh2002_eotech/Animations/1p/1p_KH2002_tozoom.baf


rem *** Triggers ***
animationSystem.createTrigger Trigger zoom_still
animationTrigger.addBundle zoom_still

animationSystem.createTrigger MovementTrigger zoom_move
animationTrigger.addBundle zoom_run
animationTrigger.valueHolder 1p_zoom_move

animationSystem.createTrigger MessageTrigger zoom_fire
animationTrigger.addBundle zoom_fire
animationTrigger.message 1

animationSystem.createTrigger Trigger zoom
animationTrigger.addChild zoom_still
animationTrigger.addChild zoom_move
animationTrigger.addChild zoom_fire

animationSystem.createTrigger Trigger still
animationTrigger.addBundle still

animationSystem.createTrigger MovementTrigger move
animationTrigger.addBundle run
animationTrigger.valueHolder 1p_move

animationSystem.createTrigger MovementTrigger sprint
animationTrigger.addBundle sprint
animationTrigger.valueHolder 1p_sprint

animationSystem.createTrigger MessageTrigger fire
animationTrigger.addBundle fire
animationTrigger.message 1

animationSystem.createTrigger MessageTrigger reload
animationTrigger.addBundle reload
animationTrigger.message 2

animationSystem.createTrigger Trigger normal
animationTrigger.addChild still
animationTrigger.addChild move
animationTrigger.addChild sprint
animationTrigger.addChild fire
animationTrigger.addChild reload

animationSystem.createTrigger SwitchMessageTrigger root
animationTrigger.addChild zoom
animationTrigger.addChild normal
animationTrigger.addBundle zoomTransition
animationTrigger.message 4

animationSystem.createTrigger Trigger startup
animationTrigger.addBundle deploy

animationSystem.createTrigger Trigger completeTree
animationTrigger.addChild root
animationTrigger.addChild startup

