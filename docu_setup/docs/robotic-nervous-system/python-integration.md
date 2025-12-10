# Chapter 2: Integrating Python with ROS 2

As an AI developer, integrating Python with ROS 2 is crucial for building intelligent robotic applications. ROS 2 provides `rclpy`, a Python client library for ROS 2, which allows you to write ROS 2 nodes using Python. This chapter will guide you through the process of setting up `rclpy` and creating basic ROS 2 nodes, publishers, and subscribers in Python.

---

## Setting Up Your Python Environment

Before you begin, ensure you have ROS 2 installed (e.g., Foxy, Galactic, Humble) and your environment is sourced.

To use `rclpy`, you typically need to install it within a Python virtual environment to manage dependencies.

```bash
# Create a virtual environment
python3 -m venv ros2_ws/install/python_venv
source ros2_ws/install/python_venv/bin/activate

# Install rclpy and other necessary packages
pip install -U pip setuptools
pip install rclpy
```

---

## Creating a ROS 2 Node in Python

A ROS 2 node is the basic unit of computation. In `rclpy`, you create a node by initializing `rclpy` and then instantiating a `Node` object.

```python
import rclpy
from rclpy.node import Node

class MinimalPublisher(Node):

    def __init__(self):
        super().__init__('minimal_publisher')
        self.publisher_ = self.create_publisher(String, 'topic', 10)
        timer_period = 0.5  # seconds
        self.timer = self.create_timer(timer_period, self.timer_callback)
        self.i = 0

    def timer_callback(self):
        msg = String()
        msg.data = 'Hello World: %d' % self.i
        self.publisher_.publish(msg)
        self.get_logger().info('Publishing: "%s"' % msg.data)
        self.i += 1

def main(args=None):
    rclpy.init(args=args)

    minimal_publisher = MinimalPublisher()

    rclpy.spin(minimal_publisher)

    # Destroy the node explicitly
    # (optional - otherwise it will be done automatically
    # when the garbage collector destroys the node object)
    minimal_publisher.destroy_node()
    rclpy.shutdown()

if __name__ == '__main__':
    main()
```

---

## Implementing a Publisher

A publisher node sends messages to a topic. Here's how to create a simple string publisher.

To define custom message types, you'd typically define them in a `msg` package and then import them. For simplicity, we'll use the standard `std_msgs.msg.String` message type.

```python reference-code
filepath=docu_setup/src/components/HomepageFeatures/python/publisher.py
```

---

## Implementing a Subscriber

A subscriber node receives messages from a topic. This example shows a subscriber that listens to the 'topic' and prints the received messages.

```python reference-code
filepath=docu_setup/src/components/HomepageFeatures/python/subscriber.py
```

---

## Summary

This chapter has introduced you to `rclpy` and demonstrated how to create ROS 2 nodes, publishers, and subscribers in Python. With these foundational skills, you can begin to integrate powerful Python-based AI agents and algorithms into your ROS 2 robotic systems. In the next section, we will provide the complete code snippets for the publisher and subscriber, ready for you to use in your Docusaurus documentation.

---

## Deeper Dive into `rclpy`

`rclpy` provides a Pythonic interface to the core ROS 2 client library (`rcl`). Understanding its nuances is key to developing robust and efficient ROS 2 applications in Python.

### Node Initialization and Shutdown

Every `rclpy` application must initialize and then shut down the ROS 2 client library.

*   **`rclpy.init(args=None)`**: This function initializes the `rclpy` client library. It takes an optional `args` parameter, which allows you to pass command-line arguments to your ROS 2 node, such as remapping rules or `rclpy`-specific arguments.
*   **`rclpy.create_node(node_name, **kwargs)`**: A convenience function to create a basic `Node` object. For more complex nodes, it's common to inherit from `rclpy.node.Node` as shown in the previous examples.
*   **`rclpy.spin(node)`**: This function blocks until the node is explicitly shut down or the ROS 2 context is torn down. It processes all pending callbacks (timers, subscriptions, service requests) in a loop.
*   **`rclpy.shutdown()`**: This function deinitializes the `rclpy` client library, releasing all ROS 2 resources. It should always be called when your node is finished.

Proper initialization and shutdown are vital for resource management and preventing memory leaks in long-running robotic applications.

### Timers and Callbacks

Timers are a fundamental mechanism in `rclpy` for scheduling periodic tasks. They are often used for publishing data at a fixed rate, performing regular sensor checks, or updating control loops.

*   **`node.create_timer(timer_period_sec, callback_function)`**: This method creates a timer that will call `callback_function` every `timer_period_sec` seconds. The callback function executes within the `rclpy.spin()` loop.
*   **Callback Groups**: For more advanced concurrency, `rclpy` supports callback groups. These allow you to define how different callbacks are executed (e.g., mutually exclusive, reentrant), which is crucial for managing shared resources and avoiding deadlocks in complex robot behaviors.

### Creating Custom Message Types

While `std_msgs` provides basic message types, real-world robotic applications frequently require custom data structures. ROS 2 uses Interface Definition Language (IDL) files (e.g., `.msg`, `.srv`, `.action` files) to define these custom types.

*   **Defining `.msg` files**: You define the fields and their types in a `.msg` file. For example, a `MotorState.msg` might contain `float32 position`, `float32 velocity`, `float32 effort`.
*   **Building Packages**: These `.msg` files are then "built" by your ROS 2 package, generating corresponding Python classes that `rclpy` nodes can use to publish and subscribe to. This ensures type safety and interoperability.

---

## Advanced `rclpy` Features for Robotics

### ROS 2 Services in `rclpy`

Building on the concept of services from Chapter 1, `rclpy` allows you to implement both service clients and service servers.

*   **Service Server**: A node that offers a service. It defines a callback function that is executed when a client requests the service.
    ```python
    # Example: Simple AddTwoInts service server
    from example_interfaces.srv import AddTwoInts
    import rclpy
    from rclpy.node import Node

    class MinimalService(Node):
        def __init__(self):
            super().__init__('minimal_service')
            self.srv = self.create_service(AddTwoInts, 'add_two_ints', self.add_two_ints_callback)

        def add_two_ints_callback(self, request, response):
            response.sum = request.a + request.b
            self.get_logger().info('Incoming request\na: %d b: %d' % (request.a, request.b))
            return response

    def main(args=None):
        rclpy.init(args=args)
        minimal_service = MinimalService()
        rclpy.spin(minimal_service)
        rclpy.shutdown()

    if __name__ == '__main__':
        main()
    ```
*   **Service Client**: A node that sends a request to a service server and waits for a response.
    ```python
    # Example: Simple AddTwoInts service client
    import sys
    from example_interfaces.srv import AddTwoInts
    import rclpy
    from rclpy.node import Node

    class MinimalClientAsync(Node):
        def __init__(self):
            super().__init__('minimal_client_async')
            self.cli = self.create_client(AddTwoInts, 'add_two_ints')
            while not self.cli.wait_for_service(timeout_sec=1.0):
                self.get_logger().info('service not available, waiting again...')
            self.req = AddTwoInts.Request()

        def send_request(self):
            self.req.a = int(sys.argv[1])
            self.req.b = int(sys.argv[2])
            self.future = self.cli.call_async(self.req)
            rclpy.spin_until_future_complete(self, self.future)
            return self.future.result()

    def main(args=None):
        rclpy.init(args=args)
        minimal_client = MinimalClientAsync()
        response = minimal_client.send_request()
        minimal_client.get_logger().info(
            'Result of add_two_ints: for %d + %d = %d' %
            (minimal_client.req.a, minimal_client.req.b, response.sum))
        minimal_client.destroy_node()
        rclpy.shutdown()

    if __name__ == '__main__':
        main()
    ```

### Parameters in `rclpy`

`rclpy` nodes can declare and manage parameters. This allows for dynamic configuration without recompiling your code.

*   **Declaring Parameters**:
    ```python
    self.declare_parameter('my_parameter', 'default_value')
    ```
*   **Getting/Setting Parameters**:
    ```python
    my_param = self.get_parameter('my_parameter').get_parameter_value().string_value
    self.set_parameters([rclpy.Parameter('my_parameter', rclpy.Parameter.Type.STRING, 'new_value')])
    ```
Parameters are particularly useful for tuning robot behaviors, such as sensor sensitivities or motor speeds, on the fly.

### ROS 2 Actions in `rclpy`

For long-running, goal-oriented tasks with continuous feedback and cancellability, `rclpy` supports ROS 2 Actions. These are more complex than services but offer greater flexibility for tasks like "navigate to a point" or "perform a complex manipulation sequence."

*   **Action Client**: Sends an action goal, receives feedback, and processes the result.
*   **Action Server**: Processes action goals, sends feedback, and eventually a result.

Implementing actions involves defining `.action` IDL files and using `rclpy.action.ActionClient` and `rclpy.action.ActionServer`.

---

## Debugging `rclpy` Nodes

Effective debugging is crucial for developing reliable robotic systems. `rclpy` integrates with ROS 2's powerful logging system and command-line tools.

### Using ROS 2 Logging

As mentioned, `rclpy.logging` allows you to output messages. You can control the logging level of individual nodes or the entire ROS 2 system.

*   **`self.get_logger().info("Message")`**: Standard way to log messages from within a node.
*   **`ros2 param set /my_node logger_level DEBUG`**: Command-line tool to change a node's logging level at runtime.

### Command-Line Tools for Inspection

ROS 2 provides a suite of command-line tools that are invaluable for debugging `rclpy` nodes:

*   **`ros2 node list`**: Lists all active nodes.
*   **`ros2 node info /my_node`**: Shows information about a specific node, including its publications, subscriptions, services, and parameters.
*   **`ros2 topic list`**: Lists all active topics.
*   **`ros2 topic info /my_topic`**: Provides details about a topic, including its message type, publishers, and subscribers.
*   **`ros2 topic echo /my_topic`**: Displays messages published on a topic in real-time.
*   **`ros2 service list`**: Lists all active services.
*   **`ros2 service type /my_service`**: Shows the type of a service.
*   **`ros2 service call /my_service <service_type> <arguments>`**: Calls a service with specified arguments.

These tools allow you to inspect the ROS 2 graph and verify communication, which is often the first step in diagnosing issues.

---

## Python AI Agent Example: Simple Robot Control

Let's consider a simple Python AI agent that wants to make a simulated humanoid robot move. The robot might expose a `/cmd_vel` topic that accepts `geometry_msgs/msg/Twist` messages to control its linear and angular velocity.

```python
# simple_ai_agent.py
import rclpy
from rclpy.node import Node
from geometry_msgs.msg import Twist # Assuming a standard Twist message for robot velocity commands

class SimpleAIAgent(Node):
    def __init__(self):
        super().__init__('simple_ai_agent')
        self.publisher_ = self.create_publisher(Twist, '/cmd_vel', 10)
        self.timer = self.create_timer(1.0, self.agent_decision_callback) # Make a decision every second
        self.get_logger().info("Simple AI Agent Node started.")

    def agent_decision_callback(self):
        twist_msg = Twist()
        # Simple decision: make the robot move forward slowly and turn slightly
        twist_msg.linear.x = 0.1 # Move forward at 0.1 m/s
        twist_msg.angular.z = 0.05 # Turn slightly counter-clockwise

        self.publisher_.publish(twist_msg)
        self.get_logger().info(f"Publishing cmd_vel: linear.x={twist_msg.linear.x}, angular.z={twist_msg.angular.z}")

def main(args=None):
    rclpy.init(args=args)
    agent_node = SimpleAIAgent()
    rclpy.spin(agent_node)
    agent_node.destroy_node()
    rclpy.shutdown()

if __name__ == '__main__':
    main()
```
This example illustrates how easily a Python script can become an intelligent agent within the ROS 2 ecosystem, publishing commands derived from its internal logic.

---

## Python Node Interacting with ROS 2 Graph: A Conceptual Diagram

```mermaid
graph TD
    subgraph Python Environment
        A[SimpleAIAgent Node (Python)] -- Publishes Twist --> B(cmd_vel Topic)
    end

    subgraph ROS 2 Graph
        B -- Subscribes to Twist --> C(Robot Base Controller Node)
        C -- Controls --> D[Physical Robot Base]
    end
```
This diagram shows the `SimpleAIAgent` (Python node) publishing velocity commands to the `/cmd_vel` topic, which the `Robot Base Controller Node` subscribes to, ultimately controlling the physical robot's movement.

---

## Summary

This chapter has provided a comprehensive look at integrating Python with ROS 2 using `rclpy`. We've covered foundational aspects like node lifecycle and timers, delved into advanced features such as services and parameters, and discussed essential debugging techniques. The simple AI agent example demonstrated the practical application of `rclpy` in controlling a robot. These tools and concepts empower AI developers to build sophisticated robotic behaviors and decision-making systems using Python.

In the next chapter, we will learn how to model a humanoid robot using URDF, providing the physical description necessary for simulation and control.