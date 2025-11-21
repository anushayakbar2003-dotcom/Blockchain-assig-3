// SPDX-License-Identifier: MIT
pragma solidity ^0.8.21;

contract SimpleTaskManager {
    uint public taskCount = 0;
    
    struct Task {
        uint id;
        string content;
        bool completed;
    }
    
    mapping(uint => Task) public tasks;
    
    event TaskCreated(uint id, string content, bool completed);
    event TaskCompleted(uint id);
    
    function createTask(string memory _content) public {
        taskCount++;
        tasks[taskCount] = Task(taskCount, _content, false);
        emit TaskCreated(taskCount, _content, false);
    }
    
    function completeTask(uint _taskId) public {
        require(_taskId > 0 && _taskId <= taskCount, "Task does not exist");
        tasks[_taskId].completed = true;
        emit TaskCompleted(_taskId);
    }
    
    function getTaskCount() public view returns (uint) {
        return taskCount;
    }
    
    function isTaskCompleted(uint _taskId) public view returns (bool) {
        require(_taskId > 0 && _taskId <= taskCount, "Task does not exist");
        return tasks[_taskId].completed;
    }
    
    function getTask(uint _taskId) public view returns (uint, string memory, bool) {
        require(_taskId > 0 && _taskId <= taskCount, "Task does not exist");
        Task memory task = tasks[_taskId];
        return (task.id, task.content, task.completed);
    }
}
