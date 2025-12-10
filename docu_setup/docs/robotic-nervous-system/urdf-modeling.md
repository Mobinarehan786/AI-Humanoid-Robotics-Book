# Chapter 3: Modeling a Humanoid Robot with URDF

To accurately simulate and control humanoid robots in a ROS 2 environment, a precise model of the robot's physical characteristics is essential. URDF (Unified Robot Description Format) is an XML format used in ROS to describe all elements of a robot. It allows you to define the robot's kinematics (links and joints) and its visual and collision properties.

---

## What is URDF?

URDF is an XML file that describes the kinematic and dynamic properties of a robot. It's composed of two primary elements:

-   **`<link>`**: Represents a rigid body segment of the robot (e.g., a limb, a torso, a head). Links have physical properties such as mass, inertia, visual appearance, and collision geometry.
-   **`<joint>`**: Defines the kinematic and dynamic properties of the connection between two links. Joints can be `revolute` (rotating), `prismatic` (sliding), `continuous`, `fixed`, `planar`, or `floating`.

---

## Basic URDF Structure

A URDF file starts with a `<robot>` tag, which contains multiple `<link>` and `<joint>` definitions.

```xml reference-code
filepath=docu_setup/static/urdf/simple_robot.urdf
```

---

## Key Elements of a Link

-   **`<visual>`**: Describes the visual properties of the link, including its geometry (box, cylinder, sphere, mesh) and material (color, texture).
-   **`<collision>`**: Defines the collision geometry of the link. This is often simplified compared to the visual geometry to improve simulation performance.
-   **`<inertial>`**: Specifies the physical properties like mass and inertia tensor, crucial for accurate physics simulation.

---

## Key Elements of a Joint

-   **`<parent>` and `<child>`**: Specify the two links connected by the joint.
-   **`<origin>`**: Defines the joint's position and orientation relative to the parent link.
-   **`<axis>`**: For rotational or prismatic joints, specifies the axis of motion.
-   **`<limit>`**: For actuated joints, sets the upper and lower position limits, velocity limits, and effort limits.

---

## Why URDF is Important for Humanoids

For complex robots like humanoids, URDF provides a standardized and hierarchical way to:

-   **Represent the robot's structure**: Clearly define each segment and its connections.
-   **Enable simulation**: Physics engines use URDF properties to simulate realistic robot behavior.
-   **Facilitate control**: Control algorithms can use the kinematic and dynamic information from URDF to plan movements.
-   **Support visualization**: Tools like RViz (ROS Visualization) can render the robot model from its URDF.

By mastering URDF, you gain the ability to accurately describe and manipulate virtual representations of humanoid robots, a fundamental step towards real-world robotics.

---

## Summary

This chapter has provided an introduction to URDF, covering its basic structure, key elements like links and joints, and its significance in humanoid robot modeling within the ROS 2 ecosystem. In the next section, we will create a sample URDF file for a simple robot, which you can then integrate into your Docusaurus documentation.