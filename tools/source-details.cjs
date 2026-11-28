/* Source-page audit additions. The existing 47 lessons remain unchanged. */
const sections=[];
const P=(first,last=first)=>Array.from({length:last-first+1},(_,i)=>first+i);
const D=(lesson,id,pages,title,items,extra={})=>sections.push({lesson,id,pages,title,items,...extra});

// Module 1: retain the full enumerations, distinctions, and source conditions.
D('os-purpose','os-goals',P(5,7),'The definition, goals, and four components',[
 ['Operating system','System software provides the interface to hardware and coordinates the execution of application programs.'],
 ['Goal 1: execute programs','Help users run programs and solve their computing problems.'],
 ['Goal 2: convenience','Provide usable interfaces and common services instead of requiring every application to control each device.'],
 ['Goal 3: efficiency','Use the available hardware resources efficiently. These goals can involve tradeoffs.'],
 ['Hardware','The CPU, memory, and I/O devices supply the basic computing resources.'],
 ['Applications','Word processors, games, and business applications use those resources to perform user tasks.'],
 ['Users','People or other participants request the computing work.'],
 ['OS coordination','The OS controls shared hardware use among applications and users.']
],{note:'The slide says no computer can be used without an OS. Treat that as its general-purpose computing context. Specialized bare-metal programs can run without a general-purpose OS.'});
D('os-services','nine-services',P(8,13),'All nine OS services and what each one means',[
 ['1. User interface','Let the user enter commands or data and receive information. The source lists command-line, batch-based, and graphical interfaces.'],
 ['2. Program execution','Load a program into memory, start its execution, and handle its completion or failure.'],
 ['3. File-system manipulation','Read and write files and directories. Create, delete, search, name, and list files and their information.'],
 ['4. I/O operations','Read or write devices such as disks, tapes, printers, and keyboards through controlled services.'],
 ['5. Communication','Exchange information between processes on the same computer or different networked computers.'],
 ['6. Resource allocation','Distribute CPU time, memory, file storage, and I/O devices among competing work.'],
 ['7. Error detection','Detect problems in the CPU, memory, I/O devices, or user programs and take an appropriate action.'],
 ['8. Job accounting','Record time and resource use by tasks, users, or groups. Accounting does not necessarily involve monetary billing.'],
 ['9. Security and protection','Protection controls permitted access. Security addresses threats such as denial of service, malware, identity theft, and theft of service.']
],{example:{title:'One action can use several services',steps:['A user selects a document through the graphical interface.','The application requests file-system access. The OS checks the file permissions.','The OS requests disk I/O and allocates memory for the returned data.','An I/O failure invokes error handling. Usage records can also update the accounting information.']}});
D('os-types','six-os-types',P(15,21),'All six operating-system categories',[],{table:{headers:['Category','Defining emphasis','Source examples and limits'],rows:[
 ['Batch OS','Collect jobs with similar needs and run the batch with little interaction during execution.','The source describes offline job submission to an operator, historically using punched cards.'],
 ['Time sharing','Switch CPU allocation frequently enough to support interactive use.','UNIX, Linux, Multics, and Windows are source examples. Ready jobs need CPU scheduling; memory pressure can require swapping.'],
 ['Distributed system','Coordinate physically separate, possibly different networked computers.','The source mentions telecommunications, the web, and cloud computing as distributed settings. These are examples, not identical OS implementations.'],
 ['Network OS','Provide shared network services and manage users, groups, files, printers, applications, and access.','The source lists Windows Server, UNIX/Linux, Mac OS X Server, NetWare, and BSD/OS. Product names are historical illustrations.'],
 ['Real-time OS','Meet the application’s response and deadline requirements.','The source uses robots, air-traffic control, and missile systems; examples include QNX, VxWorks, LynxOS, OSE, RTLinux, and Windows CE.'],
 ['Handheld / mobile OS','Support smartphones, tablets, PDAs, wearables, and related mobile devices.','Android, iOS, Symbian, BlackBerry OS, and Windows Mobile are source examples, including historical products.']
 ]},note:'The slide’s “response time < 1 second” is a classroom time-sharing target, not a universal guarantee. Real-time correctness depends on stated deadlines, not merely a fast average.'});
D('kernel-modes','kernel-residency',P(14),'Kernel and bootloader: identify the continuing role',[
 ['Kernel','The central running OS component manages resources and mediates application access to hardware. Core kernel code remains resident while the OS operates.'],
 ['Bootloader','Startup software places or helps place the OS in memory and transfers control to startup code.'],
 ['Sequence','The source introduces the kernel as loading after the bootloader. Keep that startup role separate from ongoing scheduling and memory management.']
]);
D('interrupts','controllers-and-buffers',P(23,24),'CPU, controllers, buses, and local buffers',[
 ['Common bus and shared memory','CPUs and device controllers communicate through the interconnect and access main memory. They can compete for memory cycles.'],
 ['Device controller','A controller manages a particular device type and has a local buffer.'],
 ['Data movement','In the source model, a device transfers data to its controller buffer. The CPU moves data between that buffer and main memory.'],
 ['Concurrent I/O','The device and CPU can make progress during overlapping time intervals. A device operation does not mean the CPU executes that device’s work.'],
 ['Completion interrupt','The controller signals completion so the OS can handle the result and update the waiting process.']
],{figure:{page:23,caption:'The source connects the CPU, disk controller, USB controller, graphics adapter, and memory through a shared interconnect.'},example:{title:'Follow a keyboard input',steps:['The keyboard controller receives input and keeps the relevant data in its buffer.','The controller raises an interrupt.','The handler preserves the required context and handles the input.','A process waiting for that input can become ready. The scheduler still selects when it runs.']}});
D('interrupts','interrupt-categories',P(25,27),'Hardware events, software events, polling, and vectors',[
 ['Hardware interrupt','A hardware device signals an event, such as a key press, mouse activity, or device completion.'],
 ['Software-originated event','The source groups erroneous instructions and deliberate OS requests under software interrupts or traps. Their exact names depend on the architecture.'],
 ['Fault or exception examples','Division by zero, an invalid opcode, and a stack-related fault originate from instruction execution.'],
 ['System call','A program intentionally requests an OS service through a controlled entry. It is not the same cause as a device-completion interrupt.'],
 ['Saved state','Preserve the required CPU registers and program counter so the interrupted work can resume correctly.'],
 ['Polling','Check devices or status sources to determine which one needs service.'],
 ['Vectored handling','Use event-specific vector information to locate the appropriate handler. Different events have different handling code.']
]);
D('kernel-modes','privilege-boundary',P(28),'Dual-mode protection and the mode bit',[
 ['User mode','Ordinary application code has restricted privileges.'],
 ['Kernel mode','Trusted OS code can perform the privileged operations needed to manage the machine.'],
 ['Privileged instruction','The processor permits the operation only at an appropriate privilege level.'],
 ['Source encoding','The slide uses user = 1 and kernel = 0. Learn the distinction; these numeric encodings are not universal across architectures.'],
 ['Service transition','A system call enters the required OS privilege level. Returning from the service restores the caller’s appropriate execution mode.'],
 ['Mode versus process switch','A mode switch can return to the same process. A process context switch changes which process’s execution state runs.']
]);
D('architectures','processor-arrangements',P(29,34),'Single processors, multiple processors, and multiple cores',[
 ['Single general-purpose processor','One main CPU executes the general-purpose instruction set. Specialized device processors can still exist in the machine.'],
 ['Multiprocessor system','Several processors share work and system resources. The source also uses parallel and tightly coupled terminology.'],
 ['Throughput advantage','More processors can complete more total work, but serial work and coordination prevent guaranteed proportional speedup.'],
 ['Economy of scale','Processors can share storage, peripherals, and power supplies instead of duplicating complete single-processor systems.'],
 ['Reliability advantage','Suitable redundancy can preserve some service after a failure. Graceful degradation reduces capacity; fault tolerance aims to continue required service.'],
 ['Asymmetric multiprocessing','Processors have assigned roles, often with a controlling boss and specialized workers.'],
 ['Symmetric multiprocessing (SMP)','Processors act as peers and can perform OS work without the same fixed boss–worker division.'],
 ['Multicore','Several computing cores share one chip. In the source’s dual-core example, each core has its own register set and local cache. Cache arrangements vary by design.']
],{figure:{page:33,caption:'The source contrasts asymmetric and symmetric processing. Read the processor roles instead of memorizing the drawing’s labels.'},note:'Statements that “most systems” use one processor and that a design is “recent” describe the source’s historical context. They are not current market statistics.'});
D('architectures','clusters-and-environments',P(35,40),'Clusters and the computing environments',[
 ['Cluster','Separate systems cooperate. The source shows shared storage through a storage-area network (SAN).'],
 ['NAS and SAN inset','The source figure contrasts network-attached file storage with storage-area access. File sharing and block-storage access are different interfaces; neither means the computers become one processor chip.'],
 ['High availability','Other coordinated nodes can maintain service when one node fails.'],
 ['Asymmetric clustering','One machine can remain in hot standby, ready to take over.'],
 ['Symmetric clustering','Several nodes run applications and monitor one another.'],
 ['High-performance computing (HPC)','Some clusters combine work for performance instead of primarily providing failover.'],
 ['Traditional office and home settings','The source traces a shift from isolated computers and terminals toward networked, remote, and protected access.'],
 ['Mobile environment','Handheld devices supply computing and network access with mobile-device constraints.'],
 ['Client–server','A client requests a service and a server provides it. A compute server performs requested computation; a file server stores and retrieves files.'],
 ['Peer-to-peer (P2P)','A node can request, provide, or do both. Nodes join and discover services through a central lookup or a discovery/broadcast mechanism.'],
 ['Historical P2P examples','Napster and BitTorrent illustrate peer arrangements. The example name is not the definition.']
],{figure:{page:36,caption:'The cluster diagram shows separate computers connected to shared storage. A cluster is not one multicore processor chip.'}});
D('architectures','virtual-cloud-license',P(41,44),'Virtualization, emulation, cloud categories, and licensing',[
 ['Virtualization','Separate guest environments share underlying computing resources. Hosted virtual machines are one example; not every hypervisor runs as an ordinary application.'],
 ['Emulation','Reproduce a target machine or instruction-set environment. The source emphasizes use when the source and target CPU types differ.'],
 ['Cloud computing','Deliver computing, storage, platforms, or applications as services across a network. Virtualization can support that delivery.'],
 ['Public cloud','The source describes a cloud service available through the Internet.'],
 ['Private cloud','The source describes a cloud operated for one organization’s own use.'],
 ['Hybrid cloud','Combine private and public cloud elements.'],
 ['SaaS','Supply an application for the customer to use.'],
 ['PaaS','Supply a managed application platform or software stack on which the customer deploys code.'],
 ['IaaS','Supply infrastructure such as servers, virtual machines, or storage. More OS administration remains with the customer.'],
 ['Open-source license','Grant rights to inspect, change, and redistribute software subject to the license terms. The copyright holder retains copyright.'],
 ['FSF, GNU, and GPL','The source associates the Free Software Foundation and GNU with copyleft licensing. GPL is one license family, not the definition of every open-source license.'],
 ['Historical OS examples','GNU/Linux, BSD systems, and source-available/open releases in the Solaris family illustrate licensing discussions. Licensing and processor architecture are different dimensions.']
]);

// Module 2: make the screenshot’s distinctions explicit and restore omitted process-management topics.
D('process-states','process-concept',P(5,7),'Process concept: passive program, active process',[
 ['Program — passive entity','A program is stored instructions, such as an executable file on disk. The file alone has no current execution progress.'],
 ['Process — active entity','A process is a program in execution, together with its current state and allocated resources.'],
 ['Operating system processes','System processes execute system code to perform OS work.'],
 ['User processes','User processes execute user code for application tasks. A controlled system call can temporarily execute OS code on behalf of a user process.'],
 ['Same program, separate processes','Two instances can use the same executable while retaining different process identifiers, registers, stacks, data, and resource contexts.'],
 ['Concurrent progress','The CPU or CPUs can multiplex execution among processes. On one execution core, interleaving does not mean simultaneous instruction execution.'],
 ['CPU burst','A period in which the process performs CPU execution.'],
 ['I/O burst','A period associated with waiting for or performing the required I/O. A typical process alternates CPU bursts and I/O waits.'],
 ['Life-cycle pattern','CPU burst → I/O wait → CPU burst → I/O wait, continuing until the final CPU burst and termination request.']
],{figure:{page:5,caption:'The original process-concept slide supplied in the screenshot. The definitions above retain its passive/active and system/user distinctions.'},example:{title:'Executable versus two running instances',steps:['A calculator executable saved on disk is a program.','Starting it creates one process with a current instruction position and working values.','Starting it again creates another process using the same program instructions.','Closing the first instance terminates that process. The second process can continue.']},note:'The system/user distinction describes the code’s role. The user/kernel mode distinction describes privilege. Do not treat those two classifications as identical.'});
D('process-states','process-memory-sections',P(8,9),'The four process-memory sections',[
 ['Text / code','The program’s executable instructions.'],
 ['Data','Global variables and static variables.'],
 ['Heap','Memory allocated dynamically during execution.'],
 ['Stack','Temporary call data, including parameters, return addresses, and local variables in the simplified model.'],
 ['Program counter (PC)','The address of the next instruction to execute. Its current value belongs to execution context.'],
 ['CPU registers','Current working values needed to continue execution. These also belong to execution context.']
],{figure:{page:8,caption:'The source’s simplified process layout separates text, data, heap, and stack. The arrows illustrate possible growth, not a universal address-layout rule.'},note:'PDF page 9 describes PC/register activity under “Text.” That wording mixes two ideas. Text contains instructions; saved PC and register values record the process’s current execution state.'});
D('process-states','five-states-complete',P(10,11),'All five states and every transition in the diagram',[],{table:{headers:['State or transition','Meaning or trigger'],rows:[
 ['New','The OS is creating the process.'],['Ready','The process can run but waits for processor allocation.'],['Running','The processor executes its instructions.'],['Waiting / blocked','The process needs an event, such as I/O completion, before it can continue.'],['Terminated','The process has finished execution.'],
 ['New → Ready','Admission makes the process eligible.'],['Ready → Running','The scheduler dispatches it.'],['Running → Ready','An interrupt or scheduling preemption removes its current CPU allocation.'],['Running → Waiting','The process requests I/O or waits for an event.'],['Waiting → Ready','The required I/O or event completes.'],['Running → Terminated','The process exits.']
 ]},example:{title:'Decide what the process needs',steps:['If only a CPU allocation is missing, classify the process as ready.','If the process cannot continue until disk data arrives, classify it as waiting.','When disk data arrives, move it to ready. Another process can still hold the CPU.']}});
D('pcb-context','pcb-seven-fields',P(12,16),'The PCB: all seven information groups',[
 ['PCB / task control block','The per-process record stores information that varies from one process to another.'],
 ['1. Process state','Record whether the process is new, ready, running, waiting, or terminated/halted in the stated model.'],
 ['2. Program counter','Record the address of the next instruction for that process.'],
 ['3. CPU registers','Save accumulators, index registers, stack pointers, general-purpose registers, and condition codes as required by the processor.'],
 ['4. CPU-scheduling information','Store priority, scheduling-queue pointers, and the applicable scheduling parameters.'],
 ['5. Memory-management information','Store the region limits, page-table information, or other mapping state used by the memory scheme.'],
 ['6. Accounting information','Record CPU time, elapsed time, time limits, account information, and job or process numbers.'],
 ['7. I/O-status information','Record outstanding requests, allocated devices, and open files.'],
 ['Context-switch sequence','Save P0’s execution state into PCB0. Restore P1’s state from PCB1. Later, save P1 and restore P0 to resume its prior progress.'],
 ['Overhead','Saving and restoring context consumes time without performing the selected user process’s useful burst work.']
],{figure:{page:16,caption:'The source context-switch diagram shows one process idle while the OS saves or restores context and another process executes.'}});
D('schedulers','creation-termination',P(17,20),'Process creation, parent and child, and termination',[
 ['Create-process request','A running process can request creation of another process through the appropriate OS interface.'],
 ['Parent process','The process that creates the child.'],
 ['Child process','A newly created process. A child can create further children, forming a process tree.'],
 ['Resource source','A child can receive resources directly from the OS or an allowed subset of the parent’s resources.'],
 ['Resource limits','Limiting children to allocated resources can help control excessive process creation. It does not make unlimited creation safe.'],
 ['Concurrent parent and child','The parent can continue while the child also makes progress.'],
 ['Parent waits','The parent can wait for its child or children to terminate.'],
 ['Normal termination','A process finishes and uses the OS termination/exit mechanism.'],
 ['Parent-requested termination','The source gives excessive child resource use and a no-longer-needed child task as examples. The actual permission rules depend on the OS.'],
 ['Cascading termination','In systems with this policy, parent termination causes its children to terminate too. This is a policy, not a rule of every OS.']
],{example:{title:'A parent waits for a child',steps:['A shell starts a child process to run a requested program.','The shell can wait while the child executes. The waiting shell does not need to occupy the CPU.','When the child exits, the completion event can make the shell ready again.','The scheduler decides when the ready shell resumes.']}});
D('schedulers','independent-cooperating',P(21,24),'Independent and cooperating processes; why multiprogramming helps',[
 ['Independent process','In the source model, it does not affect or share relevant state with another process. Its result depends on its input state.'],
 ['Deterministic and reproducible model','The same complete input state produces the same result. The source also describes stopping and restarting without affecting other work.'],
 ['Cooperating process','It can affect or be affected by another process, commonly through shared data or communication.'],
 ['Relative execution order','Unsynchronized shared operations can produce different results when their order changes. Cooperation does not make every well-synchronized program inherently unpredictable.'],
 ['Communication','Provide a way for cooperating processes to exchange information.'],
 ['Synchronization','Coordinate the order and conditions of shared actions so the required result is preserved.'],
 ['Multiprogramming goal','Keep another ready process running while one process waits for I/O. This can improve CPU utilization and throughput.'],
 ['Source illustration','Pages 23–24 show a specific interleaving that raises utilization from 50% to 100%. Those values belong to that diagram, not every workload.']
],{example:{title:'A lost shared update',steps:['Two processes read a shared counter whose value is 10.','Each independently calculates 10 + 1.','Both store 11, so one intended increment is lost.','A suitable synchronization mechanism must protect the complete read–change–write operation.']}});
D('schedulers','queues-and-frequency',P(25,29),'Scheduling queues and scheduler frequency',[
 ['Job / input queue','The source uses this name for the collection of submitted or system jobs awaiting the relevant admission step.'],
 ['Ready queue','Processes resident in memory that are ready for CPU execution.'],
 ['Queue migration','Processes move between ready, waiting, and other scheduling queues as their state changes.'],
 ['Long-term / job scheduler','Admit work from secondary storage into memory. Control the degree of multiprogramming, meaning the number of admitted processes.'],
 ['Long-term timing','Admission happens relatively infrequently, so this scheduler can spend more time on each selection.'],
 ['Short-term / CPU scheduler','Choose a ready process for the CPU. It runs frequently and must make fast decisions.'],
 ['Medium-term scheduler','Swap selected processes out of memory to reduce memory pressure. Restore them later so they can continue.'],
 ['Swapping','Move a process’s residency out and later back in. It differs from choosing the next ready CPU process.'],
 ['Context switch','Save the old execution state and load the selected execution state. Count its nonzero time only when the calculation model includes it.']
]);
D('cpu-metrics','scheduling-events',P(30,32),'The four CPU-scheduling decision events',[],{table:{headers:['Event','What the OS must consider'],rows:[
 ['1. Running → Waiting','The process releases the CPU to await I/O or another event. Select another ready process if one exists.'],
 ['2. Running → Ready','The current process loses its CPU allocation, such as at time-slice expiration. The scheduler selects what runs next.'],
 ['3. Waiting → Ready','An event completion adds an eligible process. A preemptive policy can compare it with the running process.'],
 ['4. Running → Terminated','The process finishes. Select another ready process if one exists.']
 ]},note:'Nonpreemptive scheduling lets a selected burst continue until completion or blocking. Preemption can use a higher priority, shorter remaining time, or a quantum; it is not limited to time slicing.'});
D('cpu-metrics','criteria-and-variability',P(33,37),'All five criteria, their goals, and the limit of averages',[
 ['CPU utilization','The fraction of the stated observation interval during which the CPU is busy. A scheduling comparison generally seeks higher utilization.'],
 ['Throughput','Completed processes or jobs per unit time. Seek higher throughput for the stated workload.'],
 ['Turnaround time','Arrival/submission to completion. A general process can spend that interval in admission, ready waiting, CPU execution, and I/O.'],
 ['Waiting time','Time in the ready queue. Time waiting for an I/O event is not ready-queue waiting.'],
 ['Response time','Arrival/request to the first response. In the site’s CPU exercises, first CPU start supplies the simplified first-response event.'],
 ['Optimization direction','Generally minimize turnaround, waiting, and response times. Different workload requirements can make different policies preferable.'],
 ['Maximum and variance','A good mean can hide a very slow user experience. A bound on the maximum response or a more predictable response can matter more.'],
 ['Source percentage examples','The slide’s 40%–90% CPU-use range is illustrative. It is not a universal acceptable range for every system.'],
 ['Algorithm groups','The course treats FCFS, SJF, and nonpreemptive priority as nonpreemptive. SRTF, preemptive priority, and RR can preempt.']
]);
D('fcfs','fcfs-source-rule',P(38,41),'FCFS: source assumptions and formula limits',[
 ['Selection','Serve ready work in arrival order. Do not reorder it by burst length.'],
 ['Nonpreemption','A later short job waits if a long burst is already running.'],
 ['Single uninterrupted burst','Start − arrival equals waiting time only when no later ready-queue waits occur.'],
 ['General exercise identity','For the one-burst, no-I/O exercises, use completion − arrival − burst for waiting time, including preempted processes.'],
 ['Source label correction','Page 40 labels the turnaround-average formula as average waiting time a second time. Sum turnaround values to calculate average turnaround.']
]);
D('sjf','sjf-source-rule',P(42,44),'SJF: next burst, availability, and ties',[
 ['Selection','Choose the shortest next CPU burst among processes that have already arrived and are ready.'],
 ['FCFS tie','Use arrival order to break equal-burst ties, then the stated input order if arrivals also match.'],
 ['Nonpreemptive course version','Keep the selected burst until it finishes or blocks. A shorter future arrival does not run before it arrives.'],
 ['Comparison','Changing arrivals can change the schedule even when the burst values remain unchanged.']
]);
D('priority-np','priority-source-rule',P(45,46),'Priority: rank direction and the tie rule',[
 ['Priority information','The system can assign rank from resource or time requirements.'],
 ['Highest rank','Select the highest-priority ready process. A small number is not inherently a higher rank unless the problem says so.'],
 ['Source convention','The source examples make numeric priority 1 higher than 2 and 3.'],
 ['Equal priority','Use FCFS among equal-ranked ready processes. The nonpreemptive policy does not interrupt the current burst.']
]);
D('srtf','srtf-source-rule',P(47,49),'SRTF: remaining work, not original burst',[
 ['Decision point','Recompare eligible work when a process arrives or the current process finishes.'],
 ['Remaining burst','Subtract the CPU time already executed before comparing the current process with a new arrival.'],
 ['Preemption condition','A new process with strictly shorter remaining work can take the CPU. Apply the stated rule for equal values.'],
 ['Waiting formula','Add all ready-queue waits, or use turnaround − burst in the no-I/O model. One first-start subtraction is insufficient after preemption.']
]);
D('priority-p','preemptive-priority-source',P(50,51),'Preemptive priority: when an arrival can interrupt',[
 ['Rank comparison','Compare the new ready process’s priority with the currently running process’s priority.'],
 ['Preempt only when outranked','A higher-ranked arrival can interrupt. Equal or lower rank does not require a switch under this site’s keep-current tie rule.'],
 ['Source example','The staggered-arrival example contains a later process with the same highest rank as P1. Equal rank alone does not force preemption.']
]);
D('round-robin','rr-source-detail',P(52,54),'Round Robin: the queue, quantum, and overhead tradeoff',[
 ['Quantum / time slice','The maximum CPU time granted in one turn. A process that finishes early uses only its remaining burst.'],
 ['Circular ready queue','Remove the queue front to run it. Put unfinished work at the tail after the stated boundary arrivals.'],
 ['Source example','The slide uses a 3 ms quantum. The full source walkthrough below retains that value.'],
 ['Very large quantum','When bursts complete within one turn, the policy approaches FCFS.'],
 ['Very small quantum','Frequent context switches can consume substantial time if switching has a nonzero cost.'],
 ['80% heuristic','The source suggests choosing a quantum longer than about 80% of CPU bursts. This is a tuning heuristic, not a guaranteed optimal rule.']
]);

// Module 3: allocation vocabulary, binding stages, and the complete source calculations.
D('binding','memory-manager-duties',P(5,7),'Memory-management duties and the translation pipeline',[
 ['Track memory','Record which regions are allocated, which are free, and which process owns each allocation.'],
 ['Allocate and release','Decide how much memory a process receives and update the free state when it releases memory.'],
 ['Residency changes','Coordinate movement between main memory and secondary storage when the memory scheme requires it.'],
 ['Address binding','Map addresses from one representation or address space to another.'],
 ['Source program','The human-readable code enters the compiler or assembler.'],
 ['Object module','The compiler or assembler produces object code that can still need other modules and symbol resolution.'],
 ['Linker / linkage editor','Combine object modules and required libraries into a loadable executable.'],
 ['Loader','Place the executable in memory and perform the required loading/relocation work.'],
 ['Execution-time library work','Dynamic loading and dynamic linking defer different parts of the work until later.']
]);
D('binding','three-binding-times',P(8,14),'Compile-time, load-time, and execution-time binding',[],{table:{headers:['Binding time','Location decision','Consequence if the placement changes'],rows:[
 ['Compile time','The compiler knows the required location and can generate absolute addresses.','The fixed-address program can need recompilation for a different placement. A conflicting location is a load/placement problem, not permission to overwrite another process.'],
 ['Load time','The compiler produces relocatable code; the loader resolves placement when loading it.','Changing the fixed loaded placement can require reloading or further relocation support.'],
 ['Execution time','Hardware-supported runtime translation maps process-visible addresses to the current physical location.','The OS can support relocation during execution, including the moves required by compaction.']
 ]},note:'The source links execution-time binding with dynamic linking in one sentence. They are different concepts: one maps addresses; the other resolves references to library code.'});
D('binding','loading-versus-linking',P(11,12),'Dynamic loading and dynamic linking',[
 ['Dynamic loading','Keep an unused routine on disk until it is called. Load it when required and update the relevant address information.'],
 ['Memory benefit','Rarely used routines need not occupy RAM throughout execution.'],
 ['Dynamic linking','Resolve the program’s references to a library at load time or runtime, according to the mechanism.'],
 ['Size and sharing','A program need not embed every library implementation as private code. The actual memory benefit depends on the implementation.'],
 ['The distinction','Loading brings code into memory. Linking connects references to the code that implements them.']
]);
D('relocation','logical-physical-mmu',P(13,18),'Logical addresses, physical addresses, and simple relocation',[
 ['Logical address','An address generated or used in the process-visible execution model.'],
 ['Physical address','The address presented to the memory hardware after translation.'],
 ['MMU','The memory management unit performs the relevant runtime address translation.'],
 ['Relocation / base register','In the simple model, add the process’s relocation base to a valid logical offset.'],
 ['Source example','Base 14,000 maps logical offset 0 to physical 14,000. Logical 346 maps to 14,346.'],
 ['Low and high memory','The source illustrates an OS region in low memory and user processes above it. This is a teaching arrangement, not every OS’s physical layout.'],
 ['Single partition','Reserve the OS region and give the remaining user region to one user process. This simple scheme does not support several resident user jobs.'],
 ['Allocation vocabulary','The source lists MFT, MVT, MRVT, paging, and segmentation. These are different placement and translation schemes.']
],{math:[[String.raw`PA=14000+346=14346`,'The offset is relative to the selected process base. Validate any stated region limit before forming an accepted access.']]});
D('fixed-fit','fixed-partition-mechanics',P(19,27),'Fixed partitions: what stays fixed and what the queue controls',[
 ['MFT','Multiple Fixed Partition Technique fixes the nonoverlapping partition boundaries. The partitions can have equal or unequal sizes.'],
 ['One process per partition','The resident-job count is bounded by the number of available user partitions, even if some partitions have unused interiors.'],
 ['Release','When the process terminates, its partition becomes available for another job.'],
 ['First fit','Scan free partitions in address order and choose the first one large enough for the current job.'],
 ['Best fit','Choose the smallest currently free partition that can hold the current job. The source describes a size-ordered free/busy list.'],
 ['Admission versus placement','Strict FCFS admission can stop at a blocked first job. The fit rule does not itself authorize a later job to bypass it.'],
 ['Source memory','32 K total minus 10 K for the OS leaves user partitions 8, 6, 4, and 4 K.'],
 ['Source jobs','Jobs 1–4 request 4, 6, 6, and 2 K. The walkthrough below shows each placement.']
],{note:'Page 26 calls partition 4 an 8 K partition and repeats “Job 3” in its final bullet. The original partition diagram makes partition 4 equal to 4 K; the final placement is Job 4.'});
D('fragmentation','fragmentation-and-growth',P(28,32),'Growth, two kinds of waste, and the utilization denominator',[
 ['Growth beyond a partition','The source gives three possible responses: end the process, return an out-of-memory condition, or relocate it into a larger partition if supported.'],
 ['Partition design','Choosing the number and sizes of fixed partitions affects which job combinations fit. There is no single universally best size split.'],
 ['Internal fragmentation','For an occupied partition, subtract the job size from that partition’s capacity. Add these unused interiors over occupied partitions only.'],
 ['External fragmentation','In a contiguous variable-allocation model, enough total free memory can exist without one sufficiently large contiguous hole.'],
 ['Source terminology','The fixed-partition example calls the two unused 4 K partitions external fragmentation. Here they are reported as free but unsuitable fixed-partition capacity.'],
 ['User-memory utilization','The source uses useful resident job bytes divided by 22 K of user capacity. It excludes the 10 K OS region.'],
 ['Source first fit','Jobs 1 and 2 use 10 K of useful data. Their occupied interiors waste 4 K; 8 K remains in unused partitions.'],
 ['Source best fit','All four jobs use 18 K of useful data and leave 4 K inside occupied partitions.']
],{math:[[String.raw`U_{\rm first}=\frac{4+6}{22}\times100\%\approx45.45\%`,'The slide rounds this to about 45.5%.'],[String.raw`U_{\rm best}=\frac{4+6+6+2}{22}\times100\%\approx81.82\%`,'Use the same user-memory denominator for both comparisons.']]});
D('dynamic-memory','variable-partitions',P(33,42),'MVT, holes, splitting, coalescing, and compaction',[
 ['MVT','Multiple Variable Partition Technique allocates a region sized to the current request in the simplified model. The number of regions can change.'],
 ['Hole','A contiguous free address range. Initially, the user-memory area can be one large hole.'],
 ['Split','Allocate the required beginning or selected portion of a suitable hole and return its unused remainder to the free set.'],
 ['Release','Return a departing job’s region to the free set.'],
 ['Coalescing','Merge adjacent free holes. Do not join holes across a live allocation without moving that allocation.'],
 ['First fit','Choose the first suitable hole in scan order.'],
 ['Best fit','Choose the smallest suitable hole. It can leave small fragments that are hard to reuse.'],
 ['Worst fit','Choose the largest suitable hole. This is a different leftover-space tradeoff, not a guarantee against fragmentation.'],
 ['Compaction / relocatable MVT','Move live allocations to combine separated free memory. This requires runtime relocation support and has a real movement cost.'],
 ['Simplified exact-size assumption','The source excludes allocation-alignment and metadata overhead when saying MVT has no internal fragmentation. Real allocators can have such overhead.'],
 ['Concurrent residence times','A job’s memory residence runs while other jobs are resident. Do not add all residence times as if only one job can exist at once.']
],{note:'Page 42 attributes the earlier final completion to best fit. Its diagram first compacts memory. Best fit alone cannot combine the separated 30 K and 26 K holes into a 50 K allocation.'});
D('paging-address','paging-foundations',P(43,48),'Pages, frames, page tables, and the page-file distinction',[
 ['Page','A fixed-size unit of a process’s logical address space.'],
 ['Frame','A fixed-size unit of physical memory. In basic paging, its size equals the page size.'],
 ['Noncontiguous placement','Different logical pages can occupy different, nonadjacent physical frames. Each individual page still occupies its mapped frame.'],
 ['Page number','Use the high-order logical-address field as the page-table index.'],
 ['Offset','Keep the position within the page unchanged during basic translation.'],
 ['Page-table entry','The source’s examples store a frame number. Multiply it by the page size to obtain that frame’s byte base, then add the offset.'],
 ['Paging versus demand paging','Paging is the translation/placement scheme. Demand paging adds the rule that a needed nonresident page is brought in on demand.'],
 ['Virtual memory and a page file','A page file can supply backing storage. Virtual memory is the address-space abstraction and residency system, not simply a disk section that becomes physical RAM.']
]);
D('address-bits','binary-address-fields',P(49,56),'Address bits: derive the page and frame fields',[
 ['Addressing unit','Determine whether addresses count bytes or words before using page sizes. The worked source example is byte-addressed.'],
 ['Offset width','A page of 2ⁿ addressing units needs n low-order offset bits.'],
 ['Logical page width','For a 2ᵐ-unit logical space, the remaining m − n high-order bits identify the page.'],
 ['Physical frame width','For the physical-memory size, subtract the same offset width from its physical-address width.'],
 ['Source sizes','16 logical bytes, 32 physical bytes, and 4-byte pages give four logical pages and eight physical frames.'],
 ['Source bit fields','Logical addresses use 2 page bits + 2 offset bits. Physical addresses use 3 frame bits + the same 2 offset bits.'],
 ['Source translation','Logical 0101₂ splits as page 01₂ and offset 01₂. Page 1 maps to frame 110₂, giving physical 11001₂ = 25.'],
 ['Separate examples','Page 48 and page 53 illustrate different page-table contents. Use the mapping belonging to the actual example.']
],{math:[[String.raw`LA=0101_2=5,\quad p=1,\quad d=1,\quad f=6,\quad PA=6(4)+1=25`,'The offset stays 01₂ while the page field is replaced by the mapped frame field.']]});
D('paging-waste','whole-pages-and-tail',P(57,58),'Whole-page allocation and the source’s final-page waste',[
 ['External holes','Basic equal-size frame allocation does not require one contiguous physical region for all process pages.'],
 ['Tail waste','A partially used final page still occupies one complete frame.'],
 ['Source calculation','72,766 bytes divide into 35 full 2,048-byte pages plus 1,086 bytes. Allocate 36 pages in total.'],
 ['Allocated bytes','36 × 2,048 = 73,728 bytes. Subtract 72,766 useful bytes to obtain 962 unused bytes.'],
 ['Worst case','A size just one byte above an exact page multiple needs an extra frame with page size minus one unused bytes.'],
 ['Exact multiple','A process whose size is an exact page multiple has no final-page tail waste in this model.']
],{math:[[String.raw`72766=35(2048)+1086,\quad I=2048-1086=962\ {\rm bytes}`,'The quotient is rounded upward for allocation; the remainder measures used bytes in the final page.']]});
D('segmentation','segment-table-and-limits',P(59,62),'Variable-length segments and the full source table',[
 ['Logical structure','A process can contain segments for its main program, subroutines, stack, symbol table, and other related functions or data.'],
 ['Segmented address','Select a segment, then an offset within that segment.'],
 ['Physical placement','Segments can be separate from one another physically, while each individual segment occupies a contiguous region in this simple model.'],
 ['Segment table','Each entry contains that segment’s physical base and permitted length, called its limit.'],
 ['Bounds first','A length of L permits offsets 0 through L − 1. An offset equal to L is invalid.'],
 ['Source valid access','Segment 3 has base 3,200 and length 1,100. Offset 852 is valid and maps to 4,052.'],
 ['Source invalid access','Segment 0 has length 1,000. Offset 1,222 fails the bound; do not accept a base-plus-offset sum.']
],{table:{headers:['Segment','Base','Length / limit','Valid offsets'],rows:[[0,1400,1000,'0–999'],[1,6300,400,'0–399'],[2,4300,400,'0–399'],[3,3200,1100,'0–1099'],[4,4700,1000,'0–999']]},figure:{page:61,caption:'The source’s segment table and physical placement. The order of physical bases need not match the segment numbers.'}});

// Module 4: explain the full residency and replacement mechanism before counting faults.
D('virtual-locality','virtual-memory-benefits',P(5,9),'Virtual memory: separation and benefits with conditions',[
 ['Logical versus resident memory','A process can have a larger logical address space than the subset currently resident in physical memory.'],
 ['Partial residency','Execution does not require every process page to remain in RAM at the same time. The currently needed instruction and data must become accessible.'],
 ['Rare paths','Unusual error-handling code need not occupy physical frames until it is used.'],
 ['Larger programs','The virtual address space can exceed available physical RAM, subject to address-space and backing-resource limits.'],
 ['More resident work','Smaller resident sets can let more processes share physical memory.'],
 ['Less initial transfer','Loading only needed pages can reduce initial loading or swapping I/O. This does not guarantee faster execution if faults become frequent.']
]);
D('virtual-locality','demand-paging-and-locality',P(10,14),'Demand paging, presence information, and locality',[
 ['Pager','Bring required pages into memory instead of transferring an entire process each time. The source calls this lazy swapping.'],
 ['Presence / valid-invalid bit','The source uses valid to indicate resident and invalid to indicate nonresident. Other hardware can use different field names and encodings.'],
 ['Legal nonresident page','A permitted page absent from RAM can be brought in when referenced.'],
 ['Illegal access','An out-of-range or disallowed address is not made valid merely by allocating a frame.'],
 ['Pure demand paging','In the limiting model, no page is brought in before it is required. The first instruction access can trigger the first page load.'],
 ['Temporal locality','Repeated use of the same instructions or data, such as a loop or frequently called routine.'],
 ['Spatial locality','Use of nearby addresses, such as consecutive array elements.'],
 ['Working-set behavior','A limited actively used group of pages makes demand paging useful. Locality does not guarantee that every access hits.']
],{note:'The source describes a nonresident-page trap as an invalid-address error. Separate a legal page’s residency fault from an actually illegal address or permission violation.'});
D('page-fault-cost','fault-service-sequence',P(12,21),'The complete page-fault and replacement sequence',[],{ordered:[
 'The CPU references a page whose required presence information does not permit the current access.',
 'A trap transfers control to the OS. Check that the address and attempted operation are legal.',
 'Locate the requested page’s backing data.',
 'Use a free frame if one exists. Otherwise, select a victim according to the replacement policy.',
 'Preserve a dirty victim’s modified contents when required. Mark the victim’s mapping nonresident and update the relevant frame records.',
 'Read the requested page into the selected frame. The faulting process can block while the I/O occurs.',
 'Update the page and frame tables so the new mapping is present and correct.',
 'Restart the interrupted access when the process can run again. Do not skip the requested instruction.'
 ],figure:{page:12,caption:'The original fault-handling diagram connects the memory reference, OS trap, backing-store read, mapping update, and instruction restart.'},note:'A fault can cause an outgoing write and an incoming read. A clean victim with an available unchanged backing copy can avoid the outgoing write; the incoming page still needs its data.'});
D('page-fault-cost','dirty-allocation-replacement',P(15,21),'Dirty pages, frame allocation, and replacement are separate decisions',[
 ['No free frame','The source discusses ending work or replacing a resident page. Page replacement preserves the intended virtual-memory service when feasible.'],
 ['Dirty / modify bit','A write marks the page as modified relative to its synchronized backing copy.'],
 ['Dirty victim','Its current contents can need writing back before its frame is reused.'],
 ['Clean backed victim','Its unchanged data can be reconstructed from backing storage, so it need not always be written out again.'],
 ['Frame allocation','Decide how many frames each process receives.'],
 ['Page replacement','Decide which eligible resident page gives up a frame.'],
 ['Thrashing','Excessive faults and paging can leave little time for useful execution when active working sets do not fit.'],
 ['Access-time arithmetic','Convert all times to one unit. Distinguish an extra fault penalty from a complete fault-service branch before taking an expected time.']
]);
D('fifo-pages','reference-string-and-fifo',P(22,27),'Reference strings, initial faults, and FIFO’s queue',[
 ['Reference string','The ordered sequence of page numbers requested by the process.'],
 ['Evaluation','Run the same trace with a stated number of initially empty frames and count absent-page references.'],
 ['Fault versus replacement','Loading into an empty frame is still a fault. A replacement occurs only when an occupied frame must be reused.'],
 ['FIFO head','Evict the page that entered memory earliest among current residents.'],
 ['FIFO tail','Append a newly loaded page to the back. A resident-page hit does not refresh its original insertion age.'],
 ['Correctness versus performance','Evicting an active legal page does not inherently corrupt the program. It can cause another fault and reduce performance.'],
 ['Source trace','The 20-reference, three-frame source example produces 15 FIFO faults and 5 hits. The complete trace appears below.']
]);
D('belady','belady-and-comparison',P(28,33),'Belady’s anomaly and fair comparisons',[
 ['Anomaly','For some FIFO reference strings, adding a frame increases the fault count. This does not mean more memory always hurts.'],
 ['Source anomaly string','1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5. FIFO produces 9 faults with three empty frames and 10 with four.'],
 ['Matched conditions','Keep the same reference string, starting state, and fault-count definition when comparing policies or capacities.'],
 ['Source three-policy comparison','For the 20-reference source trace: FIFO = 15 faults, LRU = 12, and Optimal = 9.'],
 ['Initialization comparison','Subtracting the first three compulsory loads leaves 12 FIFO and 6 Optimal later faults. That specific later-fault comparison gives a factor of two.'],
 ['Do not change the total','When reporting the full trace, retain those initial faults in every algorithm’s total.']
]);
D('optimal-pages','optimal-detail',P(30,31),'Optimal replacement and the role of future knowledge',[
 ['Victim rule','Replace the resident page whose next use is farthest in the future. A page never used again is a suitable farthest-future victim.'],
 ['Bounded claim','Optimal minimizes faults for the stated complete reference string and frame capacity. It does not remove every initial load.'],
 ['Tie','State a consistent rule when several pages have the same next-use rank.'],
 ['Practical limitation','A real online OS generally does not know the entire future trace. Use Optimal as a comparison benchmark.']
]);
D('lru-pages','lru-detail',P(32,33),'LRU: use history includes hits',[
 ['Victim rule','Replace the resident page whose last use lies farthest in the past.'],
 ['Hit update','A hit changes the page’s most recent use, even though no page is loaded.'],
 ['FIFO distinction','Load age and last-use age are different records. A recent hit can protect a page under LRU while leaving its FIFO rank unchanged.'],
 ['Implementation cost','The system needs recency information or an approximation. Maintaining exact recency can have overhead.'],
 ['Source trace','The three-frame source example produces 12 LRU faults and 8 hits.']
]);

// Module 5: restore disk-management and allocation material, not only scheduling arithmetic.
D('disk-geometry','secondary-storage-geometry',P(5,11),'Secondary storage, platters, heads, tracks, and cylinders',[
 ['Secondary storage','Retain a large amount of data without requiring it all to stay in main memory.'],
 ['Magnetic tape','The source describes sequential access and uses such as backup, infrequently used information, and data transfer.'],
 ['Platter and surface','Rigid platters have magnetic recording surfaces. A drive can contain several platters.'],
 ['Track','A circular recording path on a surface.'],
 ['Sector','A subdivision of a track used to organize recorded data.'],
 ['Read/write head','Read or change data on the selected surface. A conventional HDD head flies above the recording surface rather than intentionally scraping it.'],
 ['Head crash','Unintended surface contact can damage the recording medium and destroy data.'],
 ['Fixed-head arrangement','A separate head for each track avoids a mechanical seek between those tracks but requires many heads.'],
 ['Movable-head arrangement','Move the head assembly to select a track; the source describes one head per surface.'],
 ['Cylinder','The set of tracks at the same radial position across surfaces, accessible without changing the head assembly’s radial position.'],
 ['Floppy example','The source contrasts a floppy’s contact-reading arrangement and the historical 3.5-inch, 1.44 MB format. These are historical examples.'],
 ['Rotation and heat','Rotation affects performance, noise, and heat, but RPM alone does not determine complete throughput or reliability.']
],{note:'The source’s “recent” 10,000 RPM drive, typical-speed range, and extra-fan claims are dated examples. They do not specify every current device or cooling requirement.'});
D('disk-geometry','directory-logical-blocks',P(12,15),'Directories, logical blocks, CLV, and CAV',[
 ['Device directory','Record filenames and the metadata needed to identify and locate their data.'],
 ['Source metadata list','Location, length, type, owner, creation time, last-use time, and protection information. Actual file systems can organize this differently.'],
 ['Logical block address','Treat the device as a numbered array of logical transfer blocks. The source uses 512- and 1,024-byte block examples.'],
 ['CLV: constant linear velocity','Keep the linear recording speed approximately constant. The source describes varying RPM as the head moves radially.'],
 ['CLV geometry model','At uniform linear bit density, a longer outer track can hold more bits and sectors than an inner track.'],
 ['CAV: constant angular velocity','Keep the rotation rate approximately constant.'],
 ['CAV geometry model','The source’s simplified example gives each track the same sector count. Constant RPM itself does not require equal sectors per track in every real design.'],
 ['CAV density in that model','Putting the same bit count on a shorter inner track gives a higher linear bit density than on a longer outer track.'],
 ['Historical media examples','The source associates CLV with CD/DVD examples and CAV with hard/floppy disks. These describe the classroom model rather than every drive mode.']
]);
D('disk-geometry','format-boot-bad-blocks',[16,17,18,55,56],'Access time, disk formatting, boot blocks, and bad blocks',[
 ['Seek time','Move the head to the required track.'],
 ['Rotational latency','Wait for the required sector to rotate beneath the head.'],
 ['Transfer time','Move the actual data between the device and memory.'],
 ['Physical / low-level formatting','Organize the medium into addressable sectors. The source describes sector identifiers and error-correcting code (ECC).'],
 ['ECC','Store redundant information that helps detect and, within the code’s capability, correct data errors. It cannot repair every physical failure.'],
 ['Logical formatting distinction','Creating a file system is a separate operation from physically establishing sectors. This distinction explains the source’s physical-formatting term.'],
 ['Bootstrap program','Initialize the system sufficiently to begin loading and running the OS. The source includes CPU registers, controllers, and memory initialization.'],
 ['Boot block','Storage reserved for boot-related code or information in the illustrated disk-boot model.'],
 ['Bad block','A region can become unreadable or unwritable. A full device failure can require replacement.'],
 ['Recovery limit','Correction, remapping, and usable backups address different problems. Reformatting alone does not recover destroyed data.'],
 ['Repeated source material','Pages 55–56 repeat the formatting, bootstrap, and bad-block concepts from pages 17–18.']
]);
D('free-space','four-free-space-methods',P(19,23),'All four free-space representations',[
 ['Reuse','Deleted files release storage that the OS can allocate to new files. Track the available blocks separately from a file’s block mapping.'],
 ['Bit vector / bitmap','Use one state bit per block. In this module, 0 means free and 1 means allocated. Other systems can use the reverse convention.'],
 ['Bitmap example','Blocks 2–5, 8–13, 17–18, and 25–27 are free in the source’s example. Read bit position as block number.'],
 ['Bitmap cost','The bitmap itself consumes memory or storage. Its byte size is the block count divided by eight, rounded upward.'],
 ['Linked free list','Keep a pointer to the first free block; each listed free block points to the next. Locating many blocks can require sequential traversal.'],
 ['Grouping','Store several free-block addresses in one group block. In the source, the final address points to the next block of addresses.'],
 ['Counting','Represent a contiguous free run with its starting block and run length. State whether the length includes the starting block.'],
 ['Counting example','A run starting at 20 with length 4 represents free blocks 20, 21, 22, and 23 under the inclusive-count convention.']
],{table:{headers:['Representation','One record describes','Main study distinction'],rows:[['Bitmap','One block’s state per bit','Compact state map; scan the correct bit convention.'],['Linked list','The next available block','Sequential traversal can cost time.'],['Grouping','Several available block addresses','One group can reveal many free blocks.'],['Counting','A start address and contiguous run length','Compact when free space forms long runs.']]}});
D('file-allocation','allocation-comparison',P(24,31),'Contiguous, linked, FAT, and indexed allocation',[],{table:{headers:['Method','Where the file mapping lives','Access, growth, and waste'],rows:[
 ['Contiguous','Directory records the starting block and allocated length.','Logical block i is at start + i. Adjacent extent growth can be difficult; separated free regions can prevent one contiguous allocation.'],
 ['Linked','Directory identifies the chain; data blocks contain next-block pointers.','Blocks can be scattered and the file can grow using free blocks. Arbitrary direct access can require following earlier links.'],
 ['FAT','Directory records the first block; a table indexed by block number records each next link.','Follow the table rather than subtracting an embedded pointer from every data block unless that model also specifies one.'],
 ['Indexed','Directory records an index block; entry i names data block i.','Supports direct access. A whole index block can be needed even for a small file; one index has finite capacity.']
 ]},note:'Noncontiguous block allocation avoids the requirement for one whole-file contiguous region. It can still have unused bytes inside the final allocated data block and metadata overhead.'});
D('file-allocation','source-file-mappings',P(25,31),'Read the original directory and chain examples',[
 ['Contiguous example','The source’s file3 starts at block 19 and has length 6. Its blocks are 19, 20, 21, 22, 23, and 24.'],
 ['Last-index rule','For start b and length n, the final block is b + n − 1. The length is a count, not an extra offset.'],
 ['Linked example','The source illustrates scattered blocks connected by next pointers, with a special end-of-chain marker. Follow the pointers rather than sorting the block numbers.'],
 ['FAT example','The directory starts the file at 217. FAT[217] = 618, FAT[618] = 339, and FAT[339] marks end of file.'],
 ['FAT free value','The source’s simplified table uses zero for free blocks and a special terminal value for end of chain. Do not confuse these two meanings.'],
 ['Indexed example','The directory points to index block 19. Its entries name data blocks 9, 16, 1, 10, and 25. The index block is metadata, not another payload block.']
],{figure:{page:31,caption:'The source index-block example separates the directory, the index at block 19, and the file’s scattered data blocks.'}});
D('file-overhead','pointer-space-detail',P(27,31),'Pointer overhead, useful payload, and index capacity',[
 ['Embedded next pointer','A 4-byte pointer inside a 512-byte block leaves 508 bytes for file data.'],
 ['Pointer percentage','4 ÷ 512 × 100 = 0.78125% of each such block stores the link.'],
 ['Large-disk estimate','At 40 decimal GB of these blocks, the exact pointer fraction is 312.5 decimal MB. At 40 GiB, it is 320 MiB.'],
 ['Source estimate','The slide’s “40 GB → 320 MB” is an approximate or mixed-unit illustration. State the unit convention before giving an exact total.'],
 ['Single index','A 512-byte index with 4-byte pointers holds 128 entries. At 512 data bytes per target block, it addresses 65,536 data bytes.'],
 ['Small-file index waste','Allocating a full index block for only one or two data-block pointers leaves much of the index unused.'],
 ['Capacity check','A file needing more references than the index can hold requires another defined structure. Do not silently round away its extra data.']
]);
D('disk-fcfs','disk-queue-model',P(32,37),'The disk request queue and movement model',[
 ['Queued request','If the device or controller is busy, later requests wait for service.'],
 ['Scheduling goal','Improve the stated service measure while considering policy tradeoffs. Head movement is the course’s simplified distance measure.'],
 ['Source workload','Tracks 0–199, initial head 53, queue 98, 183, 37, 122, 14, 124, 65, 67.'],
 ['Track count versus endpoint','200 zero-based tracks end at 199, not 200.'],
 ['FCFS','Keep the listed service order. Add the absolute distance of each consecutive leg.'],
 ['Source FCFS total','45 + 85 + 146 + 85 + 108 + 110 + 59 + 2 = 640 tracks.']
]);
D('disk-sstf','sstf-details',P(38,41),'SSTF: repeated nearest-request decisions',[
 ['Selection','Find the nearest outstanding request from the current head, not from the original head forever.'],
 ['Source first choices','From 53, choose 65 at distance 12 rather than 37 at distance 16. From 65, choose 67 at distance 2.'],
 ['Source service route','53 → 65 → 67 → 37 → 14 → 98 → 122 → 124 → 183. Total: 236 tracks.'],
 ['Starvation risk','A continuing arrival stream near the current head can repeatedly postpone a far request. A finite trace does not automatically demonstrate indefinite starvation.'],
 ['Optimality limit','Nearest next movement does not guarantee the smallest possible whole-route total.']
]);
D('disk-scan','scan-details',P(42,45),'SCAN and its physical endpoint',[
 ['Elevator rule','Service pending requests along the current sweep, then reverse at the physical endpoint when the remaining work requires another sweep.'],
 ['Source direction','The example starts downward toward track 0.'],
 ['Source route','53 → 37 → 14 → 0 → 65 → 67 → 98 → 122 → 124 → 183. Total: 236 tracks.'],
 ['Stopping rule','This finite example stops after the final pending request is served. Do not add an unnecessary final trip to 199.'],
 ['Direction matters','Starting upward can produce a different route and total even with the same request queue.']
]);
D('disk-cscan','cscan-details',P(46,48),'C-SCAN and counted circular return',[
 ['One service direction','Service requests during the forward sweep. Return to the opposite endpoint without servicing intervening requests on that return.'],
 ['Source direction','The example starts upward.'],
 ['Source route','53 → 65 → 67 → 98 → 122 → 124 → 183 → 199 → 0 → 14 → 37.'],
 ['Counted return','The return from 199 to 0 contributes 199 tracks under the course’s convention.'],
 ['Source total','382 tracks, including the 16-track trip from 183 to 199 and the circular return.'],
 ['Sign correction','The slide writes 183 − 199 while reporting positive 16. Distance is the absolute difference, 16.']
]);
D('disk-look','look-details',P(49,51),'LOOK: pending extremes and the source drawing correction',[
 ['Reversal point','Reverse at the final pending request in the current direction instead of traveling to an unused physical endpoint.'],
 ['Explicit upward model','53 → 65 → 67 → 98 → 122 → 124 → 183 → 37 → 14.'],
 ['Source total','The upward LOOK distance is 299 tracks.'],
 ['Source figure mismatch','Page 50 labels the direction upward, but its drawn path begins toward the lower requests. Use the stated direction for the explicitly labeled walkthrough.'],
 ['Source leg-label mismatch','Page 51’s last two labels conflict with their arithmetic. The upward LOOK return is 183 → 37, then 37 → 14: 146 + 23 tracks.']
]);
D('disk-clook','clook-and-policy-choice',P(49,54),'C-LOOK and choosing a disk policy',[
 ['Circular LOOK','Service in one direction and wrap between the extreme pending requests when another sweep is needed.'],
 ['Source upward route','53 → 65 → 67 → 98 → 122 → 124 → 183 → 14 → 37.'],
 ['Counted wrap','183 → 14 contributes 169 tracks. It does not service the intervening requests during that return.'],
 ['Source total','322 tracks when the wrap is counted. Visiting unused endpoint 199 is unnecessary for C-LOOK.'],
 ['Heavy queue','The source suggests SCAN-family policies for heavier disk loads. This is a workload-dependent policy comparison.'],
 ['At most one pending request','If every decision has only one outstanding request and no unnecessary endpoint travel is added, there is no competing request order to optimize. FCFS is simple.']
]);

// Module 6: include the image-only tables and distinguish historical wording from the mechanism.
D('survivability','os-security-and-four-roles',P(5,7),'OS security and all four survivability roles',[
 ['OS-level vulnerability','An OS weakness can affect many applications because the OS controls shared resources and privileges. Complexity can increase the attack surface.'],
 ['System survivability','Maintain or restore the essential mission within its required time, despite attacks, failures, or accidents.'],
 ['Resistance','Prevent or limit successful attacks. The source table includes authentication, access controls, encryption, message filtering, diversity, and functional isolation.'],
 ['Recognition','Detect attacks and resulting damage. The source gives intrusion detection and integrity checking.'],
 ['Recovery','Limit damage and restore essential functions within mission time constraints. Redundancy, backup restoration, and contingency plans support this role.'],
 ['Adaptation and evolution','Improve future resistance, recognition, and recovery from lessons learned. The source mentions intrusion patterns and security updates.']
],{figure:{page:7,caption:'The source’s image-only survivability table lists the roles, their purposes, and example strategies.'}});
D('survivability','connectivity-backups-policy',P(8,10),'Connectivity, backup layers, procedures, and training',[],{table:{headers:['Source configuration','Relative comparison in the slide','Added exposure examples'],rows:[
 ['Standalone, without email or Internet','Higher ease of protection; lower relative risk','Compromised passwords and viruses can still affect it.'],
 ['LAN, without Internet','Medium ease and medium relative risk','Sniffing and spoofing add to the earlier exposures.'],
 ['LAN connected to Internet','Lower ease and higher relative risk','Email, web, file-transfer, remote-access services, and earlier exposures need protection.']
 ]},items:[
 ['Relative model','The table compares connectivity scenarios. It does not calculate every system’s risk from connectivity alone.'],
 ['Layered backup schedule','Keep suitable backup generations or schedules instead of depending on one overwritten copy.'],
 ['Off-site copy','Separate one set from local disasters that can destroy the live system and nearby copies together.'],
 ['Recovery test','A stored copy is not proof of recovery. Check that essential data and services can actually be restored.'],
 ['Written procedures','The source lists backup reliability, software installation, license compliance, network safeguards, activity monitoring, and terminal-access rules.'],
 ['User training','People need to recognize and correctly perform the required security and recovery actions.'],
 ['Historical password wording','The source also recommends frequent password changes. The labeled authentication clarification below separates that historical advice from current NIST guidance.']
 ]});
D('security-breaches','accidental-data-errors',P(11,14),'Accidental breaches and incomplete data changes',[
 ['Intent versus consequence','Security-relevant damage can be deliberate or accidental. Identify the observed mechanism before assigning malicious intent.'],
 ['Accidental sources','Hardware faults, undetected OS or application errors, and natural disasters can damage data or availability.'],
 ['Incomplete modification','Unsynchronized processes can update some fields of a record without preserving the complete intended change.'],
 ['Undersized field','A numeric value can exceed its storage or display field, causing a language-specific error representation or loss of digits.'],
 ['Source illustration','The historical FORTRAN example displays asterisks; the COBOL illustration loses high-order digits. These illustrate data-handling consequences, not universal behavior of every current program.'],
 ['Credibility','Both accidental damage and an intentional intrusion can undermine confidence in the system’s information.']
],{example:{title:'A partly updated account record',steps:['A record contains a balance and a matching transaction status.','One operation changes the balance while another reads the old status.','The combined record can describe an inconsistent state even if neither user intended an attack.','Atomic updates and suitable synchronization address the consistency problem. Backups address recovery from resulting damage.']}});
D('security-breaches','intentional-access-types',P(15,18),'The source’s intentional unauthorized-access categories',[
 ['Denial of service (DoS)','Overwhelm or otherwise disrupt a service so legitimate work cannot use it. The source’s example uses many unproductive requests.'],
 ['Browsing','Search or read directories and files without the required permission. Ordinary permitted browsing is not the attack described here.'],
 ['Wiretapping','Observe transmissions without permission. The source also includes unauthorized modification, which is an active interference action.'],
 ['Repeated trials','Attempt entry by testing candidate passwords. Observing attempts does not prove that one succeeded.'],
 ['Trap door / backdoor','An undocumented or unintended entry path can bypass normal controls. A diagnostic path left accessible can become an intrusion route.'],
 ['Trash collection','Use discarded media, printouts, or similar materials to obtain information or access.'],
 ['Other intentional threats','The source also lists viruses, worms, Trojans, bombs, and blended threats. Their definitions appear in the malware notes.']
]);
D('malware','virus-types-complete',P(19,21),'All five virus types in the image-only source tables',[],{table:{headers:['Type','What the source says it infects','Meaning and limitation'],rows:[
 ['File infector','Program files such as executable .com or .exe examples.','The virus attaches to a host program; execution can permit further infection. The extensions are historical examples.'],
 ['Boot-sector virus','A disk’s boot area.','It can become active when the system starts from the infected medium.'],
 ['Master boot record virus','The master boot record.','The source describes moving a legitimate boot-record copy elsewhere and putting malicious code in the startup path.'],
 ['Multipartite virus','Both boot records and program files.','Leaving one infected component can permit reinfection of the part that was cleaned.'],
 ['Macro virus','Documents, templates, spreadsheets, or files with executable macro features.','The macro host runs the malicious instructions. A document is not harmless merely because it is not a standalone executable.']
 ]},items:[['Virus behavior','The introductory distinction is host-dependent infection and replication. The host environment executes the malicious instructions.'],['Source wording','“Self-executing” does not mean every virus runs independently without a host or triggering action.']],figure:{page:20,caption:'The source table covers file-infector, boot-sector, and master-boot-record viruses. The following source page adds multipartite and macro viruses.'}});
D('malware','malware-distinction-list',P(15,26),'Worms, Trojans, bombs, blended threats, rootkits, and ransomware',[
 ['Worm','A self-contained program that spreads between systems; attaching to a host executable is not its defining requirement.'],
 ['Trojan horse','Software appears useful or legitimate while carrying unwanted behavior. Deception does not itself require self-replication.'],
 ['Logic bomb','A payload activates when a specified condition becomes true.'],
 ['Time bomb','A logic-bomb case whose trigger is a date or time.'],
 ['Replication is separate','A trigger condition does not by itself mean that a bomb spreads independently. The source’s network-spreading wording is not its defining property.'],
 ['Blended threat','Combine several behaviors or techniques, such as a deceptive installer, spreading code, and a concealed payload.'],
 ['Rootkit','Tools obtain or conceal privileged control or activity on a compromised system.'],
 ['Ransomware','Block access to a system or data and demand payment. Encryption is common but does not define every instance.'],
 ['Overlapping labels','A single incident can have a Trojan delivery mechanism, rootkit-style concealment, and ransomware impact.']
]);
D('social-attacks','sniffing-spoofing-engineering',P(23,26),'Network observation and social engineering',[
 ['Sniffer','Inspect network packets visible to the capturing system. Authorized diagnosis differs from unauthorized interception.'],
 ['Spoofing','Imitate a trusted identity or source in email, a phone call, a website, or another communication.'],
 ['Social engineering','Manipulate people or use contextual information to obtain secrets or access.'],
 ['Source examples','Search for written passwords, try a login ID as a password, inspect scripts, or obtain personal details through contacts.'],
 ['Phishing','Use a deceptive message or site to induce disclosure or another unsafe action. The source emphasizes email.'],
 ['Spear phishing','Target a particular person or organization using more specific context.'],
 ['Smishing','Deliver phishing through SMS or text messages.'],
 ['Vishing','Use a voice call or voice-message channel for the deceptive request.'],
 ['Independent checking','A familiar name or personal detail is not independent proof of the sender. Confirm a suspicious request through an independently known official channel.']
]);
D('defense-auth','layered-controls-antivirus',P(27,28),'Layered protection and antivirus limits',[
 ['No single guarantee','The source requires continuing attention because downloads, email, exposed services, and configuration errors create different risks.'],
 ['Control layers','Antivirus, traffic filtering, restrictive access, encryption, monitoring, and recovery procedures address different mechanisms.'],
 ['Preventive checks','The source describes recording program checksums and detecting an unexpected change. A changed checksum indicates change, not automatically its cause.'],
 ['Diagnostic checks','File-size changes, replication patterns, and unusual activity can support malware detection.'],
 ['Repair versus removal','A tool can sometimes remove a viral attachment while retaining a usable host file. A standalone malicious program can require removal instead.'],
 ['Recovery confidence','The source’s blanket repair limits are simplified. The actual remedy depends on the incident, persistence, damage, and confidence in the restored system.']
]);
D('defense-auth','firewall-functions',P(29,30),'Firewall mechanisms and the source’s task list',[
 ['Core function','Enforce rules on network traffic between interfaces or security zones.'],
 ['Packet filtering','Use packet fields and rules to permit or deny traffic.'],
 ['Proxy','Act as an intermediary for a service, applying the configured access and inspection rules.'],
 ['Activity logs','Record relevant traffic and access events for review.'],
 ['Address and service rules','The source lists controls based on sender/receiver addresses and requested services.'],
 ['Combined product features','A security gateway can also provide address translation, source authentication, or checks on endpoint protection. These are not universal features of every firewall.'],
 ['Firewall versus NAT','Disguising or translating internal IP addresses describes address-translation behavior. It is not the definition of traffic filtering.'],
 ['Boundary limit','A firewall does not replace local file permissions, appropriate software handling, or user training.']
]);
D('defense-auth','authentication-kerberos-crypto',P(31,32),'Identity, permission, Kerberos tickets, and encryption',[
 ['Authentication','Check the claimant’s required identity evidence.'],
 ['Authorization','Decide whether the subject may perform the requested action on the requested resource.'],
 ['Source wording correction','The authentication slide uses “authorized” while defining identity verification. These are related but separate decisions.'],
 ['Kerberos','A network authentication protocol uses secret-key cryptography and tickets for client–server authentication. A ticket is not the user’s plaintext password.'],
 ['Ticket sequence','The client obtains the appropriate authentication evidence or ticket, presents it to the service, and uses the established protocol context.'],
 ['Permission remains necessary','A valid authentication ticket does not grant access to every file or turn the account into an administrator.'],
 ['Encryption sequence','Encrypt data, transmit or store it, and decrypt it through the corresponding authorized capability.'],
 ['Recipient-public-key confidentiality','The sender uses the intended recipient’s public key. The matching private key stays with the recipient for decryption.'],
 ['Key authenticity','Merely attaching some public key to a message does not prove that it belongs to the intended recipient.'],
 ['Different cryptographic goals','Digital signing and recipient confidentiality have different purposes and key roles. Do not treat them as the same operation.'],
 ['Costs and dependencies','Encryption consumes resources and depends on correct implementation, key protection, and recovery arrangements. It does not replace authorization.']
]);
D('passwords','historical-password-advice',P(18,35),'Password construction, dictionaries, salts, and source assumptions',[
 ['Source construction advice','The slides list eight-character minimums, mixed character classes, frequent changes, misspellings, phrase fragments, keyboard patterns, and memorable acronyms.'],
 ['Historical scope','These are source teaching examples. Predictable patterns and trivial word changes are not guaranteed to make a password hard to guess.'],
 ['Password verifier','Use an appropriate salted password-hashing scheme for verification. Reversible encryption and password hashing are different operations.'],
 ['Dictionary attack','Test likely words and patterns against a verification mechanism or a stolen verifier file. Offline guessing also depends on the derivation method and its cost.'],
 ['Unique salt','Make the stored derivation differ across accounts and reduce reuse of precomputed comparisons. A salt does not prevent every guess or make the chosen password uniformly random.'],
 ['Theoretical count','Exactly L independent positions, each with A allowed symbols and repetition permitted, give Aᴸ strings.'],
 ['Modeled time','Divide a trial count by an explicitly stated guesses-per-second rate. A search-space count alone has no time unit.'],
 ['Average-rank assumption','For a uniform target and a fixed nonrepeating trial order, the mean rank is (N + 1)/2. Human choices need not follow that distribution.'],
 ['Source table','Page 18 uses uppercase alphabetic strings and stated human/computer trial rates. Its large time estimates are model outputs, not measurements of every current attack.'],
 ['Average versus full search','The first short-string table entries use about half the space. The eight- and ten-character entries instead resemble full-space enumeration, about twice the uniform-target mean. Keep those two models separate.']
],{figure:{page:18,caption:'The original password-time table. Its larger entries mix full-search estimates with an average-time heading; the worked model below separates the two.'},note:'Current-guidance clarification: NIST SP 800-63B-4 rejects routine periodic password changes without evidence of compromise and rejects mandatory character-composition rules. It uses different minimum-length conditions for single-factor and multi-factor use. The original course wording remains visible for study.',external:{url:'https://pages.nist.gov/800-63-4/sp800-63b.html#passwordver',label:'NIST SP 800-63B-4: password verifier requirements'}});
D('passwords','factors-and-biometrics',P(36,37),'Smart cards, secret codes, and biometrics',[
 ['Knowledge','Something the claimant knows, such as a password or PIN. Two knowledge secrets are not two different factor types.'],
 ['Possession','Something the claimant has, such as the suitable hardware token in the source’s example.'],
 ['Inherence','A measured characteristic of the claimant, such as a fingerprint or iris pattern.'],
 ['Source smart-card example','Validate the token-related value and the secret code. Both required checks must succeed under the defined mechanism.'],
 ['Source biometric examples','Face, fingerprints, hand measurements, iris/retina features, and voice patterns.'],
 ['Error margin','A biometric comparison has false-match and false-rejection possibilities. It does not identify people with perfect certainty.'],
 ['Separate decisions','A successful authentication still needs a resource authorization decision.']
]);

module.exports={sections};
