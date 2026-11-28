/* Simplified reading notes adapted from the supplied 59-page Cornell notebook.
   Questions stay in Practice. The complete original notes remain in reviewer.html. */
const topics=[];
const facts=text=>text.trim().split('\n').map(line=>line.split(' :: '));
const grid=text=>{const rows=text.trim().split('\n').map(line=>line.split(' | '));return {headers:rows.shift(),rows};};
function add(module,id,title,page,lessons,cues,body,summary,extra={}){
 topics.push({module,id,title,page,lessons:lessons.split(','),cues:cues.split(' / '),facts:facts(body),summary,...extra});
}
add(1,'os-meaning','The operating system and its goals',4,'os-purpose','Operating system / Interface / Resources / Kernel / Bootloader',`
Operating system :: The OS manages the computer’s resources and provides services to applications and users.
Interface :: Applications request OS services instead of controlling every hardware detail themselves.
Three goals :: Run user programs, make the computer convenient, and use the hardware efficiently.
Four parts :: Hardware supplies resources. Applications use them. Users give tasks. The OS coordinates their use.
Kernel :: The kernel performs the central resource-management and protection work. Core kernel code remains in memory while the system runs.
Bootloader :: The bootloader loads the kernel and transfers control to it during startup.
Everyday example :: A music application asks for audio output. The OS coordinates the request with the audio device and other applications.`,
'The OS is the resource manager between applications and hardware. The bootloader starts the kernel; the kernel manages the running system.',{remember:'Application asks → OS coordinates → hardware performs.',note:'Some small embedded programs run without a general-purpose OS. The course describes an OS-managed computer.'});
add(1,'os-services-simple','The nine OS services',5,'os-services','User interface / Execution / Files / I/O / Communication / Allocation / Errors / Accounting / Protection',`
Service groups :: Some services help users run programs. Others let the system share resources and remain reliable.
Protection :: Protection controls access to resources according to permissions.
Security :: Security defends the system against threats, including unauthorized access and service disruption.`,
'The OS runs programs and coordinates files, devices, communication, resources, errors, usage records, and controlled access.',{table:grid(`Service | Meaning | Example
User interface | Accept and display information | A command line or graphical desktop
Program execution | Load, run, and finish a program | Start a text editor
File-system manipulation | Create, find, read, write, and remove files | Save a document
I/O operations | Coordinate device input and output | Read a keyboard or print a page
Communication | Exchange information between processes | Send data through a pipe or network
Resource allocation | Assign CPU time, memory, storage, and devices | Give a process a memory region
Error detection | Detect errors and respond | Handle a failed device request
Accounting | Record resource use | Measure CPU time per process
Security and protection | Defend the system and enforce access rules | Reject a file access without permission`)});
add(1,'os-types-simple','Six operating-system types',6,'os-types','Batch / Time-sharing / Distributed / Network OS / Real-time / Handheld',`
Categories :: These categories describe different goals. A real system can belong to more than one category.
Interactive response :: Time-sharing aims for short response times. The course’s under-one-second example is a goal, not a universal guarantee.
Deadline :: A real-time system must meet the timing requirements of its task. A fast average alone does not guarantee a deadline.`,
'Batch groups jobs. Time-sharing supports interaction. Distributed systems share work. Network systems share services. Real-time systems meet deadlines. Mobile systems serve handheld devices.',{table:grid(`Type | Main idea | Course examples
Batch | Group jobs and run them with little direct interaction | Offline jobs submitted to an operator
Time-sharing | Switch CPU time among ready processes | UNIX, Linux, Windows
Distributed | Coordinate work across separate networked computers | Networked services and distributed applications
Network OS | Provide shared network services | File, printer, account, and server services
Real-time | Complete required work within timing limits | Industrial control and air-traffic systems
Handheld or mobile | Manage mobile-device resources and interfaces | Android and iOS`),remember:'Grouped jobs; quick interaction; shared work; shared services; deadlines; mobile devices.'});
add(1,'computer-interrupts','Computer organization and interrupts',7,'interrupts','CPU / Controller / Bus / Memory / Buffer / Interrupt / Trap',`
Shared hardware :: CPUs and device controllers communicate with memory through interconnections such as a bus.
Device controller :: A controller manages a device and can hold data temporarily in a local buffer.
Concurrent work :: A CPU can perform other work while a device handles an I/O operation.
Hardware interrupt :: A device or timer signals an event that needs processor attention.
Exception or trap :: An instruction-related event transfers control to the OS. Examples include a system call or an arithmetic exception.
Completion example :: A disk controller completes a read and signals an interrupt. The OS handles completion and makes the waiting process ready.`,
'Controllers manage devices. Interrupts report events. The OS handles the event and decides which process runs next.',{note:'The course groups traps under software interrupts. Exact exception and trap terminology depends on the processor architecture.'});
add(1,'interrupt-modes','Interrupt handling and protected execution',8,'kernel-modes','Saved state / Polling / Vector / Handler / User mode / Kernel mode / System call',`
Save the context :: Hardware and OS code preserve the state needed to resume execution, including the program counter and registers.
Identify the source :: Polling checks possible sources. A vectored mechanism supplies an identifier that selects the relevant handler.
Handle the event :: The interrupt handler performs the required service. The OS then restores a context for execution.
User mode :: Ordinary application code runs with restricted privileges.
Kernel mode :: Trusted OS code can execute privileged operations.
System call :: A program requests a protected OS service through a controlled entry into kernel code.
Mode encoding :: The slides use 1 for user mode and 0 for kernel mode. This numeric encoding is an example, not a rule for every processor.`,
'An interrupt preserves context and enters a handler. Protected execution prevents ordinary applications from performing privileged operations directly.',{remember:'Save → identify → handle → restore.',note:'A system call changes privilege mode. It does not necessarily switch to a different process.'});
add(1,'processor-systems','Processors, cores, and clusters',9,'architectures','Single processor / Multiprocessor / AMP / SMP / Multicore / Cluster / SAN',`
Single general-purpose CPU :: One main processor executes general-purpose programs. Specialized controllers can still be present.
Multiprocessor :: Multiple processors share system resources. Benefits include greater throughput and shared hardware costs.
Reliability :: Suitable redundancy and recovery support can let remaining processors continue useful work after a failure. The course calls this graceful degradation.
Asymmetric multiprocessing :: Processors have assigned roles, often with a controlling processor.
Symmetric multiprocessing :: Peer processors can run OS and application work under the system’s scheduling rules.
Multicore :: Multiple processing cores occupy one chip. Each core has execution state; cache arrangements depend on the design.
Cluster :: Separate computers cooperate to provide a service or computation. Some clusters share storage through a storage-area network.
Cluster arrangements :: Asymmetric clustering can keep a standby node. Symmetric clustering runs services on multiple monitored nodes.`,
'Multicore puts cores on one chip. Multiprocessing shares work among processors. Clustering coordinates separate computers.',{note:'Extra processors alone do not guarantee fault tolerance. Continued service also needs suitable hardware, software, and recovery arrangements.'});
add(1,'computing-environments','Computing environments and cloud models',10,'architectures','Traditional / Mobile / Client-server / Peer-to-peer / Virtualization / Cloud / Open source',`
Traditional and mobile :: Desktop, server, and mobile environments differ in their interfaces, resource limits, and connectivity.
Client-server :: A client requests a service. A server provides it. A compute server processes requests; a file server stores and retrieves files.
Peer-to-peer :: A node can both request and provide services. Discovery can use a directory or a distributed protocol.
Virtualization :: A hypervisor provides virtual hardware for guest operating systems. It can run directly on hardware or on a host OS.
Emulation :: Software reproduces another machine’s behavior, including a different processor instruction set when needed.
Cloud service models :: SaaS supplies an application. PaaS supplies an application platform. IaaS supplies computing, storage, and network infrastructure.
Cloud deployment :: Public services serve external customers. Private services serve an organization. Hybrid arrangements combine environments.
Open source :: The license grants rights to inspect, change, and redistribute code under its conditions. GPL and BSD are different license families.`,
'Client-server and peer-to-peer describe service relationships. Virtualization provides virtual machines. Cloud computing supplies services. Open-source rights depend on the license.' );
add(2,'process-concept','A program becomes a process',13,'process-states','Passive program / Active process / System code / User code / CPU burst / I/O burst / Stack / Heap / Text / Data',`
Program :: A program is a passive set of instructions and data, such as an executable file on disk.
Process :: A process is an active instance of a program in execution. Several processes can run the same program independently.
OS and user processes :: OS processes perform system work. User processes execute application work.
CPU burst :: The process executes instructions on a CPU.
I/O burst :: The process performs or waits for I/O. Its execution alternates between CPU work and I/O activity in the course model.
Text section :: The text section contains executable instructions.
Data section :: The data section contains global and static data.
Heap :: The heap supports memory allocated during execution.
Stack :: The stack holds call-related data, such as local variables, parameters, and return addresses.`,
'A program is stored instructions. A process adds execution state, memory, and resources. Text, data, heap, and stack describe its memory regions.',{remember:'Recipe = program. One cooking session = process.',note:'The program counter and CPU registers belong to the execution context. They are not contents of the text section.'});
add(2,'process-states-simple','Five process states and the PCB',14,'pcb-context','New / Ready / Running / Waiting / Terminated / PCB / Context switch',`
PCB :: The process control block stores the OS information needed to manage a process.
PCB fields :: The fields include state, program counter, registers, scheduling information, memory mappings, accounting information, and I/O status.
Context switch :: The OS saves the old execution context and restores another process’s context.
Switching cost :: Context switching performs necessary management work but does not complete the applications’ own CPU bursts.`,
'Ready means waiting for CPU time. Waiting means waiting for an event. The PCB lets the OS manage and resume the process.',{table:grid(`State | Meaning | Common transition
New | The OS creates the process | Admission moves it to Ready
Ready | It can run but has no CPU assigned | Dispatch moves it to Running
Running | A CPU executes its instructions | Preemption, I/O wait, or completion changes its state
Waiting | It waits for I/O or another event | Event completion moves it to Ready
Terminated | Execution has ended | The OS reclaims resources`),remember:'New → Ready → Running. I/O: Running → Waiting → Ready. Completion: Running → Terminated.'});
add(2,'creation-concurrency','Process creation, termination, and cooperation',15,'schedulers','Parent / Child / Exit / Cascading termination / Independent / Cooperating / Synchronization',`
Creation :: A parent process creates a child. The OS assigns resources according to its policies.
Execution options :: The parent can continue while the child runs, or wait for the child to finish.
Termination :: A process can finish normally or be stopped because of an error, a resource limit, or an explicit termination request.
Cascading termination :: Some systems or process groups stop children when the parent ends. This behavior depends on the OS and policy.
Independent processes :: Their logical results do not depend on shared data with other processes.
Cooperating processes :: They communicate or share data. Their operations need suitable synchronization.
Concurrency :: Execution intervals overlap. On one core, processes take turns. Multiple cores can also execute work in parallel.`,
'Parents create children. Cooperating processes share information and need coordination. Concurrency does not require simultaneous execution on one core.',{note:'Cooperating processes are not inevitably nondeterministic. Correct synchronization can make their results repeatable.'});
add(2,'queues-schedulers','Multiprogramming, queues, and schedulers',16,'schedulers','Multiprogramming / Throughput / Job queue / Ready queue / Device queue / Long-term / Short-term / Medium-term',`
Multiprogramming :: Keep multiple processes available so another ready process can run while one waits for I/O.
Throughput :: Count completed jobs per stated time interval.
Job or input queue :: In the admission model, submitted jobs wait here before entering main memory.
Ready queue :: It contains processes ready to execute and waiting for a CPU.
Device or event queue :: It contains processes waiting for a particular I/O operation or event.
Degree of multiprogramming :: The number of processes in main memory in the course admission model.`,
'The long-term scheduler admits work. The short-term scheduler selects a ready process. The medium-term scheduler suspends and restores processes.',{table:grid(`Scheduler | Decision | Timing
Long-term or job | Select jobs to admit to memory | Less frequent in the course model
Short-term or CPU | Select the ready process that runs next | Frequent; the decision must be fast
Medium-term | Suspend and later restore processes | When the memory or scheduling policy needs it`),note:'An I/O-blocked process is not in the ready queue. Multiprogramming improves the opportunity to use the CPU; it does not guarantee 100% utilization.'});
add(2,'cpu-basics','CPU scheduling and its measurements',17,'cpu-metrics','AT / BT / CT / TAT / WT / RT / Utilization / Throughput / Preemption',`
Arrival time, AT :: The time the process becomes available to the scheduling model.
Burst time, BT :: The CPU work required by the process in the exercise.
Completion time, CT :: The instant the process finishes.
Turnaround time, TAT :: The full interval from arrival to completion.
Waiting time, WT :: The total time in the ready queue. Add every waiting interval when execution is interrupted.
Response time, RT :: The interval from arrival to the first CPU service in these exercises.
Optimization goals :: Maximize useful CPU utilization and throughput. Minimize waiting, turnaround, and response time as the task requires.
Preemption :: The scheduler can remove a still-ready process from the CPU. Nonpreemptive scheduling waits for blocking or completion.`,
'Build the timeline first. Read start and completion times from it. Then calculate each process’s measurements before taking averages.',{math:['cpu-metrics'],table:grid(`Scheduling event | Meaning
Running → Waiting | The process blocks, so another ready process can run
Running → Ready | A running process loses the CPU but can still execute
Waiting → Ready | An event completes; the scheduler checks its policy
Running → Terminated | The process finishes; the CPU becomes available`),note:'WT = TAT − BT assumes one modeled CPU burst, no I/O, and no extra non-ready delays. RT = first start − AT. These differ after preemption.'});
add(2,'fcfs-simple','FCFS: arrival order',18,'fcfs','Arrival order / FIFO queue / Nonpreemptive / Convoy effect',`
Selection rule :: Pick the process that has waited first in the ready queue.
Execution rule :: In the course exercises, a selected process runs its whole CPU burst.
Different arrivals :: A process cannot enter the timeline before its arrival time. An empty ready queue creates an idle interval.
Main weakness :: A long burst can make short bursts wait behind it. This is the convoy effect.`,
'FCFS uses arrival order. The arrival times change waiting and turnaround times even when the burst lengths stay the same.',{work:['fcfs']});
add(2,'sjf-simple','SJF: the shortest ready burst',19,'sjf','Ready processes / Shortest next burst / Nonpreemptive / FCFS tie',`
Selection rule :: At each free-CPU decision, compare only the processes that have already arrived.
Shortest burst :: Select the smallest next CPU burst among those ready processes.
Tie rule :: Use the stated tie rule. The course examples use FCFS for equal bursts.
No early interruption :: A newly arrived short process does not interrupt the running process in nonpreemptive SJF.
Important condition :: A shorter job arriving later cannot run before it arrives. Real systems must estimate future burst lengths.`,
'SJF means shortest among the ready jobs, not shortest anywhere in the whole input list.',{work:['sjf'],remember:'Time first: who is ready. Burst second: who is shortest.'});
add(2,'priority-simple','Priority scheduling with and without preemption',20,'priority-np,priority-p','Priority value / Higher rank / FCFS tie / Preemptive / Nonpreemptive / Starvation / Aging',`
Priority rule :: Select the ready process with the highest stated priority.
Number direction :: The course examples give smaller numbers higher priority. Always state the direction before calculation.
Nonpreemptive priority :: Keep the selected process running until its burst ends or it blocks.
Preemptive priority :: Reconsider when a higher-priority process becomes ready.
Equal priority :: The course examples use FCFS and do not force a switch when an equal-priority process arrives.
Starvation and aging :: Repeated high-priority arrivals can delay low-priority work. Aging gradually raises a waiting process’s priority.`,
'Priority chooses by rank. The preemption rule determines whether a new arrival can interrupt the current process.',{work:['priority-np','priority-p']});
add(2,'srtf-rr-simple','SRTF and Round Robin',21,'srtf,round-robin','Remaining time / Quantum / Ready queue / Boundary arrivals / Switching cost',`
SRTF :: Reconsider the shortest remaining CPU work at arrival and completion events. Remaining work, not the original burst, controls selection.
Round Robin :: Select the next ready process and run it for at most one time quantum.
Unfinished slice :: Return an unfinished process to the ready queue after its turn.
Boundary rule :: This website admits arrivals at a slice boundary before returning the unfinished process to the queue.
Large quantum :: If every burst fits within a quantum, RR behaves like FCFS for that queue.
Small quantum :: More frequent switches improve opportunities for response but increase switching overhead when switching has a nonzero cost.
Course heuristic :: The slides suggest a quantum longer than about 80% of bursts. This is a workload heuristic, not an exact guarantee.`,
'SRTF favors the smallest remaining work. RR shares CPU turns. Both can interrupt an unfinished process.',{math:['round-robin'],work:['srtf','round-robin']});
add(3,'memory-binding','Memory management and address binding',24,'binding','Allocation / Address binding / Compile time / Load time / Execution time / Dynamic loading / Linking',`
Memory management :: The OS tracks used and free memory, allocates regions, protects access, and reclaims memory.
Address binding :: Binding connects the addresses used by a program with the locations where its instructions and data reside.
Compile-time binding :: A known load location permits absolute addresses. A changed required location needs a new address arrangement, often recompilation.
Load-time binding :: Relocatable code allows the loader to choose the placement when it loads the program.
Execution-time binding :: Hardware translates addresses during execution, permitting changes to physical placement under the OS model.
Dynamic loading :: Load a routine when it is needed instead of loading every routine at startup.
Static and dynamic linking :: Static linking combines required library code before execution. Dynamic linking resolves shared-library references during loading or execution.`,
'Binding decides when addresses become connected to memory locations. Loading and linking solve related but different tasks.' );
add(3,'logical-physical','Logical addresses, physical addresses, and the MMU',25,'relocation','Logical address / Physical address / MMU / Base / Relocation / Allocation model',`
Logical address :: The address used by a program under the given memory model.
Physical address :: The address used to access physical memory.
MMU :: The memory-management unit performs hardware address translation. Different schemes use different translation rules.
Base-register model :: The MMU adds a relocation base to a valid logical offset.
Allocation choices :: The course covers a single user partition, fixed partitions, variable partitions, paging, and segmentation.
Course layout :: The low-memory OS and high-memory user regions illustrate a simple arrangement. Real OS layouts vary.`,
'Logical addresses describe the program’s view. Physical addresses describe RAM locations. Simple relocation adds a base after checking the allowed range.',{math:['relocation'],mini:{title:'Relocation: logical 346, base 14,000',steps:['Treat 346 as the logical offset in this base-register model.','Make sure the offset is inside the process’s allowed region.','Add the base: 14,000 + 346 = 14,346.','Report physical address 14,346, in the same address unit.']},note:'Adding a base is one translation model. A page-table lookup does not use the same formula.'});
add(3,'fixed-simple','Fixed partitions: first fit and best fit',26,'fixed-fit','MFT / One process per partition / First fit / Best fit / Internal waste / FCFS admission',`
Fixed partition :: The system divides its user-memory region into a fixed set of partitions. Each occupied partition holds one process.
Multiprogramming limit :: The partition count limits how many processes can be resident. Empty partitions mean fewer processes are currently resident.
First fit :: Scan the free partitions in the stated order and use the first adequate partition.
Best fit :: Use the smallest adequate free partition. Resolve equal capacities with the stated tie rule.
Admission rule :: These source examples obey strict FCFS admission. A job that cannot enter can hold later jobs behind it.
Internal waste :: Subtract the job size from the occupied partition capacity. Do not count an empty partition as internal waste.`,
'First fit chooses the first adequate partition. Best fit chooses the closest adequate capacity. The queue rule also affects admission.',{work:['fixed-fit'],note:'The source calls the two empty 4 K partitions “external fragmentation.” Here they remain labeled free partition capacity. Standard external fragmentation concerns separated holes in variable allocation.'});
add(3,'fragmentation-simple','Fragmentation and three fit strategies',27,'fragmentation','Internal waste / External holes / First fit / Best fit / Worst fit / User capacity',`
Internal fragmentation :: Unused capacity lies inside an allocated region, such as an oversized fixed partition or the final page frame.
External fragmentation :: Free capacity exists in separated holes, but no single permitted hole can satisfy a contiguous request.
First fit :: Choose the first hole large enough for the request.
Best fit :: Choose the smallest hole large enough for the request.
Worst fit :: Choose the largest available hole that can hold the request.
Utilization denominator :: State whether utilization uses total physical memory or the user-memory region after subtracting the OS.`,
'Internal means waste inside an allocation. External means free holes outside allocations. A large free total does not guarantee a large enough single hole.',{math:['fragmentation'],mini:{title:'Two holes cannot always serve one job',steps:['The free holes contain 30 K and 26 K. Their total is 56 K.','The job needs one contiguous region of 50 K.','Neither 30 K nor 26 K reaches 50 K. The job must wait without relocation or another suitable release.','Compaction can combine the holes when the model permits moving resident jobs.']}});
add(3,'variable-simple','Variable partitions and compaction',28,'dynamic-memory','MVT / Hole / Split / Coalescing / Compaction / Dynamic relocation / MRVT',`
Variable allocation :: Create a region sized for each admitted job in the simplified model. Region count and sizes can change.
Split :: Allocate the needed part of a larger hole and keep the remainder free.
Release :: Return a completed job’s region to the free-hole list.
Coalescing :: Merge adjacent free holes. Coalescing does not move live jobs.
Compaction :: Move live regions so separated free capacity becomes a larger contiguous hole.
Relocation requirement :: Moving a process during execution requires suitable dynamic relocation support.
MRVT :: Relocatable variable partitioning combines variable-size regions with relocation and compaction in the course model.
Model limit :: Exact-size textbook allocation omits alignment and allocator metadata. Real variable allocation can still waste some capacity.`,
'Coalescing joins neighboring holes. Compaction moves jobs to gather separated free space. The two operations are different.',{work:['dynamic-memory'],note:'The earlier 20 ms completion in the source example needs compaction. Best fit alone does not merge separated holes.'});
add(3,'paging-simple','Paging and page-table translation',29,'paging-address','Page / Frame / Equal size / Page number / Offset / Page table',`
Page :: A fixed-size piece of the process’s logical address space.
Frame :: An equally sized region of physical memory.
Noncontiguous placement :: Different pages of one process can occupy separate frames.
Page table :: It maps a logical page number to a physical frame number and associated status information.
Logical split :: Divide the logical address by the page size. The quotient is the page number; the remainder is the offset.
Physical combination :: Look up the frame, multiply it by the page size, and add the unchanged offset.`,
'Page belongs to the logical view. Frame belongs to RAM. Translation changes the page number to a frame number and preserves the offset.',{math:['paging-address'],mini:{title:'Logical address 13 with 4-byte pages',steps:['Divide 13 by 4: 13 = 3 × 4 + 1.','Select logical page 3. Keep offset 1.','The given page table maps page 3 to frame 2.','Calculate physical address: 2 × 4 + 1 = 9 bytes.','Do not use logical page 3 as the physical frame.']},note:'Paging is not the same as a page file. Virtual memory separates address spaces and physical memory; backing storage is one supporting mechanism.'});
add(3,'binary-waste-simple','Binary addresses and the last-page waste',30,'address-bits,paging-waste','Address bits / Offset bits / Frame bits / Ceiling / Tail waste',`
Offset width :: A page size of 2ⁿ bytes needs n offset bits in a byte-addressed model.
Logical width :: A logical space of 2ᵐ bytes uses m address bits. Its page field uses m − n bits.
Physical width :: The physical address contains the frame field followed by the same offset bits.
Whole frames :: A partial final page still uses a complete frame.
Exact multiple :: If the process size is an exact multiple of page size, its tail waste is zero.`,
'Split the bits, look up the frame, and keep the offset. Round allocated page count upward; calculate the unused capacity afterward.',{math:['address-bits','paging-waste'],mini:{title:'The two notebook examples, line by line',steps:['With 32 physical bytes and 4-byte frames, there are 8 frames. The frame field needs 3 bits; the offset needs 2 bits.','A 16-byte logical space has 4 pages. Its 4-bit address splits into 2 page bits and 2 offset bits.','Logical 0101 splits into page 01 and offset 01. The given table maps page 01 to frame 110.','Join frame 110 and offset 01: physical 11001₂ = 25. Check: 6 × 4 + 1 = 25.','For 72,766 bytes and 2,048-byte pages, 35 full pages hold 71,680 bytes. The remainder is 1,086 bytes.','Allocate 36 frames. Their capacity is 73,728 bytes. Tail waste is 73,728 − 72,766 = 962 bytes.']}});
add(3,'segments-simple','Segmentation and the limit check',31,'segmentation','Logical module / Segment number / Base / Limit / Offset / Trap',`
Segment :: A variable-size logical region, such as a code module, stack, or data region.
Segment table :: Each process has entries that give a segment’s base and allowed length.
Address parts :: Select the segment number, then check the offset against that segment’s limit.
Valid range :: If limit means length, valid offsets start at zero and stop before the limit.
Translation :: Add the valid offset to that segment’s base.
Comparison with paging :: Pages have a fixed size. Segments express variable-size logical units and can cause external fragmentation.`,
'Check the segment and offset first. Add the base only when 0 ≤ offset < limit.',{math:['segmentation'],mini:{title:'A valid access and an invalid access',steps:['Segment 3 has base 3,200. If offset 852 is within its length, physical address = 3,200 + 852 = 4,052.','Segment 0 has length 1,000. Its allowed offsets are 0 through 999.','Offset 1,222 fails the limit check and causes a protection trap.','Offset 1,000 also fails. An offset equal to the length is already outside the segment.']}});
add(4,'virtual-simple','Virtual memory and demand paging',34,'virtual-locality','Virtual address space / Partial residency / Demand paging / Pager / Present bit / Locality',`
Virtual memory :: A process uses a logical address space separate from physical memory. It need not keep every page in RAM at once.
Benefits :: Partial residency can support large address spaces, more resident processes, and less unnecessary loading.
Demand paging :: Load a page when execution needs it rather than loading the whole process first.
Pager :: The OS component manages page residency and movement between memory and backing storage.
Present or resident bit :: The course’s valid bit marks a resident page. A missing page causes a fault when referenced.
Pure demand paging :: In the ideal model, execution starts without preloaded process pages. Required accesses bring them in.
Locality :: Programs often reuse nearby data and a limited set of instructions, so a working set can serve many accesses.`,
'Virtual memory separates the program’s address view from RAM. Demand paging loads needed pages. Locality keeps repeated loading manageable.',{note:'A nonresident page is not automatically an illegal address. Some page-table designs distinguish presence and validity with separate fields. Excessive faults can make performance worse.'});
add(4,'fault-handling-simple','A page fault, from trap to restart',35,'page-fault-cost','Legal reference / Backing store / Free frame / Victim / Dirty bit / Table update / Restart',`
First check :: Decide whether the address and requested access are legal. Reject an illegal access instead of loading a page for it.
Locate the content :: Find the legal page’s backing copy, or prepare its initial content as the memory model requires.
Find a frame :: Use a free frame. If none is available, select an eligible victim.
Dirty victim :: Preserve changed data before reusing the frame when it needs writing back.
Clean victim :: An unchanged page with a valid backing copy can be discarded without writing it back.
Load and update :: Read or create the requested page, update the page-table state, and restart the faulting instruction.
Two decisions :: Frame allocation sets the available frame count. Replacement selects the resident page to remove.`,
'A legal missing page needs a frame and a table update before restart. Write back a victim only when its content needs preservation.',{math:['page-fault-cost'],remember:'Validate → locate → choose frame → preserve if dirty → load → update → restart.',note:'A dirty eviction can require an outgoing write and an incoming read. That does not make every fault exactly twice as slow.'});
add(4,'replacement-simple','FIFO, Optimal, and LRU',36,'fifo-pages,optimal-pages,lru-pages','Reference string / Frames / Hit / Fault / Load order / Future use / Recent use',`
Hit :: The referenced page is already resident. Do not add a fault.
Fault :: The page is absent. Fill an empty frame or select a victim when all frames are occupied.
Initially empty :: Count initial page loads as faults. A partly filled frame set still needs to load each absent page.
Common comparison :: The same reference string and frame count must apply to every algorithm being compared.`,
'FIFO uses arrival into memory. Optimal uses next future use. LRU uses most recent past use. Their bookkeeping rules differ.',{table:grid(`Algorithm | Victim rule | Important detail
FIFO | Remove the page loaded earliest | A hit does not refresh its FIFO position
Optimal | Remove the page used farthest in the future | A page never used again has no future demand; this policy is a benchmark
LRU | Remove the page unused for the longest past interval | Every access, including a hit, updates recency`),work:['fifo-pages','optimal-pages','lru-pages'],note:'For the displayed 20-reference string and three empty frames, FIFO gives 15 faults, Optimal 9, and LRU 12. Other inputs give other counts.'});
add(4,'belady-simple','Belady’s anomaly and fault rates',37,'belady','More frames / FIFO / Anomaly / Hits / Faults / Ratios',`
Belady’s anomaly :: A replacement policy produces more faults after the frame count increases for the same reference string.
FIFO example :: With references 1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5, FIFO gives 9 faults with three frames and 10 with four.
Comparison rule :: Keep the reference string, initial conditions, and policy unchanged when changing the frame count.
Algorithm distinction :: Standard LRU and Optimal have the stack property and do not show this anomaly.
Correctness :: A correct replacement mechanism preserves the process’s data. A poor victim policy increases work and delay, not the logical result.`,
'More frames do not always reduce FIFO faults. Count hits and faults across every reference, then calculate the requested ratio.',{math:['belady']});
add(5,'disk-structure-simple','Disk structure and logical blocks',40,'disk-geometry','Secondary storage / Platter / Track / Sector / Head / Cylinder / Logical block / Directory',`
Secondary storage :: Persistent storage keeps data without depending on active RAM. The module’s movement model describes magnetic hard disks.
Platter :: A rotating magnetic disk surface stores data in tracks divided into sectors.
Read/write head :: A movable head accesses a surface. Unwanted contact can damage the surface and data.
Cylinder :: Tracks at the same radial position on different surfaces form a cylinder in the simplified geometry.
Fixed and movable heads :: A fixed-head design assigns heads to tracks. A movable-head design moves heads across tracks.
Logical block :: The OS sees an addressable sequence of blocks. Use the block size stated in the problem.
Directory metadata :: File-system records can hold names, locations, lengths, ownership, times, and access rules. Their physical organization depends on the file system.`,
'The hard-disk model connects rotating surfaces, tracks, sectors, and movable heads. Logical blocks provide the address view used by the OS.',{note:'The slides’ 512-byte block size is an example. Block sizes and disk layouts vary. SSDs do not have a moving head or rotational latency.'});
add(5,'disk-times-simple','Disk access time, formatting, and startup',41,'disk-geometry','CLV / CAV / Seek / Rotation / Transfer / Formatting / Boot block / Bad blocks',`
Seek time :: Move the head to the required track.
Rotational latency :: Wait for the sector to rotate under the head.
Transfer time :: Transfer the requested data after positioning.
CAV :: Constant angular velocity keeps the rotation rate constant. It does not require equal sector counts on every track.
CLV :: Constant linear velocity changes rotation rate to maintain the linear speed at the reading position.
Formatting :: Physical formatting organizes sectors and error-control information. File-system formatting creates the file-system structures.
Bootstrap :: Startup code locates and starts the next boot stage or operating-system loader.
Bad blocks :: The storage system detects unusable blocks and can map them to spare locations according to the device model.`,
'Disk access combines positioning, rotation, and transfer. Head-movement distance alone is not a time measurement.',{math:['disk-geometry'],mini:{title:'Mean rotational latency at 7,200 RPM',steps:['Convert one minute to 60,000 milliseconds.','One revolution takes 60,000 ÷ 7,200 = about 8.333 ms.','A uniformly random sector position needs half a revolution on average.','Mean rotational latency = 8.333 ÷ 2 = about 4.167 ms.','Add the stated seek and transfer times only when the calculation needs total access time.']},note:'The source’s equal-sectors-per-track picture is a simplified layout. Constant rotation can coexist with different sector counts in different recording zones.'});
add(5,'free-space-simple','Four free-space representations',42,'free-space','Bitmap / Linked list / Grouping / Counting / Free run',`
Purpose :: Keep track of blocks that the file system can allocate again after deletion or release.
Bitmap convention :: The supplied slides use 0 for free and 1 for allocated. Other systems can reverse this convention.
Bitmap size :: One bit per block means eight blocks need one byte of bitmap storage.
Counting example :: A free run starting at block 8 with length 6 represents blocks 8 through 13.`,
'Bitmaps record one status bit per block. Linked lists follow free-block links. Grouping stores many addresses. Counting stores a run’s start and length.',{math:['free-space'],table:grid(`Representation | Stored information | Best point to remember
Bit vector or bitmap | One bit for each block | Read the stated meaning of 0 and 1
Linked list | A chain of free-block addresses | Traversal follows the links
Grouping | A block containing multiple free-block addresses | One read can supply several free locations
Counting | Starting address and number of adjacent free blocks | Compact for long free runs`)});
add(5,'file-allocation-simple','Contiguous allocation and linked allocation',43,'file-allocation,file-overhead','Start and length / Contiguous / Next pointer / FAT / Pointer overhead',`
Contiguous allocation :: Store a file in adjacent blocks. A start block and length describe its extent in the simple model.
Contiguous example :: Start 19 and length 6 use blocks 19 through 24.
Linked allocation :: Each data block points to the next block. The blocks need not be adjacent.
Linked example :: The file follows 9 → 16 → 1 → 10 → 25, regardless of physical adjacency.
Growth and access :: Linked allocation can use scattered free blocks. Reaching a distant logical position normally requires following earlier links.
FAT :: A file-allocation table stores the next-block information in a central table, instead of inside each data block.
Pointer location :: A pointer inside each data block reduces payload capacity. A FAT entry consumes table storage instead.`,
'Contiguous files use adjacent blocks. Linked files follow pointers. FAT moves those links into a table.',{math:['file-overhead'],mini:{title:'The source’s pointer overhead',steps:['Each physical block contains 512 bytes. Its stored next pointer uses 4 bytes.','The useful payload is 512 − 4 = 508 bytes per block in this linked model.','The pointer fraction is 4 ÷ 512 × 100 = 0.78125%.','Use 508 bytes per block when calculating data-block count for this model.','Do not subtract an in-block pointer again when a problem places the links in a separate FAT.']}});
add(5,'indexed-simple','Indexed allocation and the comparison',44,'file-allocation','Index block / Entry number / Direct access / Metadata overhead',`
Index block :: Store a file’s data-block addresses together in a separate metadata block.
Logical position :: Index entry i gives the location of logical data block i in the simple one-level model.
Directory :: The directory identifies the file’s index structure.
Direct access :: The index locates the requested data block without following every earlier file block.
Capacity and overhead :: A finite index block has a finite pointer count. Small files can leave many index entries unused.`,
'Indexed allocation collects a file’s block pointers together. It improves direct lookup but needs index storage.',{table:grid(`Method | Directory or metadata | Strength | Cost
Contiguous | Start and length | Simple sequential and direct access | Growth and external free-space fragmentation
Linked | First block and block links | Uses scattered free blocks; supports growth | Link traversal and pointer storage
Indexed | Address of an index structure | Direct block lookup | Index-block storage and capacity limits`),mini:{title:'One-level index capacity',steps:['Let the index block contain 512 bytes. Each block address needs 4 bytes.','The index stores floor(512 ÷ 4) = 128 addresses.','Each address points to a 512-byte data block.','Maximum data capacity = 128 × 512 = 65,536 bytes.','The separate 512-byte index block is metadata, not part of that useful data capacity.']}});
add(5,'fcfs-sstf-simple','Disk FCFS and SSTF',45,'disk-fcfs,disk-sstf','Head position / Request queue / Absolute distance / FCFS / SSTF / Starvation',`
Shared example :: The initial head is 53. Pending requests are 98, 183, 37, 122, 14, 124, 65, and 67 on tracks 0 through 199.
FCFS :: Serve requests in their queue order.
SSTF :: At each decision, choose the pending request nearest the current head. Recompute after every move.
Total head movement :: Add the absolute distance of every traveled leg.
Starvation :: Repeated nearby arrivals can keep a far request waiting under SSTF. The finite source example alone does not demonstrate an endless wait.`,
'FCFS uses request order. SSTF uses the nearest current request. Distance and fairness are different measures.',{math:['disk-fcfs'],work:['disk-fcfs','disk-sstf']});
add(5,'scan-simple','SCAN and C-SCAN',46,'disk-scan,disk-cscan','Initial direction / Disk endpoint / Sweep / Circular return / Stopping rule',`
SCAN :: Serve requests along the chosen direction, visit the required disk endpoint, reverse, and serve the other side.
C-SCAN :: Serve in one direction. At the endpoint, return to the opposite endpoint without serving during that return.
Travel convention :: This website counts the circular return distance.
Stopping rule :: The source calculations stop when all pending requests have been served. They do not add unneeded travel after the final service.
Direction matters :: The source SCAN case starts downward. Its C-SCAN case starts upward. State the direction before comparing totals.`,
'SCAN reverses after the endpoint. C-SCAN returns without service and resumes in the same sweep direction.',{work:['disk-scan','disk-cscan'],note:'The source’s SCAN total of 236 and C-SCAN total of 382 use their stated directions and stopping rules. They are not universal results.'});
add(5,'look-simple','LOOK, C-LOOK, and the algorithm comparison',47,'disk-look,disk-clook','Last request / Reverse / Circular jump / Direction / Comparison conditions',`
LOOK :: Sweep to the last pending request in the chosen direction, then reverse. Do not visit an unused disk endpoint.
C-LOOK :: Sweep in one direction to the last request, jump to the lowest pending request on the other side, and continue upward in this example.
Circular movement :: Count the jump when the problem states that all head travel counts.
Comparison :: Use the same queue, start, direction, endpoint rules, and travel costs when judging competing methods.
Workload :: A low movement total for one queue does not prove that a policy gives the best response or fairness for every workload.`,
'LOOK replaces disk endpoints with request endpoints. C-LOOK keeps the circular service pattern and counts its stated jump.',{work:['disk-look','disk-clook'],table:grid(`Source case | Initial rule | Total movement
FCFS | Queue order from 53 | 640 tracks
SSTF | Nearest request from 53 | 236 tracks
SCAN | Downward; visit 0; stop after final request | 236 tracks
C-SCAN | Upward; visit 199; count 199 → 0 return | 382 tracks
LOOK | Upward; reverse at request 183 | 299 tracks
C-LOOK | Upward; count 183 → 14 jump | 322 tracks`)});
add(6,'survivability-simple','The OS, security, and survivability',50,'survivability','Resistance / Recognition / Recovery / Adaptation / Connectivity / Risk',`
OS role :: The OS enforces access rules and manages resources. An OS weakness can expose many dependent services.
Survivability :: Keep the essential mission operating within its time requirements despite attacks, failures, or accidents.
Resistance :: Reduce the chance or effect of an attack through controls such as authentication, isolation, and encryption.
Recognition :: Detect suspicious activity and determine the damage through monitoring and integrity checks.
Recovery :: Restore essential services and data through backups, redundancy, and tested recovery arrangements.
Adaptation :: Improve defenses after learning from incidents and system changes.
Connectivity model :: The course compares an isolated computer, a local network, and an Internet-connected network. More exposed services create more possible entry points.`,
'A survivable system resists problems, recognizes damage, restores essential work, and improves after the incident.',{remember:'Resist → recognize → recover → adapt.',note:'The connectivity table is a teaching comparison. Actual risk also depends on configuration, controls, vulnerabilities, and the value of the exposed service.'});
add(6,'backup-breaches-simple','Backups, procedures, and accidental breaches',51,'security-breaches','Backup / Recovery / Off-site copy / Procedures / Partial update / Overflow',`
Backup policy :: State what to copy, when to copy it, where to keep copies, and how long to retain them.
Recovery plan :: State how to restore essential services. A backup needs a usable and tested restoration process.
Separate copies :: A copy outside the affected location or failure domain helps with a local disaster.
Written procedures :: Cover access, software installation, backup, monitoring, licensing, and incident response.
Accidental breach :: An error, failed component, or mistaken change can harm security or data without a planned attacker.
Partial update :: Unsynchronized operations can leave a record with inconsistent fields.
Field overflow :: A value larger than its permitted representation can fail, be truncated, or appear as asterisks, depending on the language, format, and operation.`,
'Backups support recovery. Procedures and coordinated updates reduce mistakes. Security failures can be accidental as well as intentional.',{note:'The source describes FORTRAN asterisk output and COBOL truncation examples. These are operation-dependent examples, not universal behavior for every program.'});
add(6,'attacks-malware-simple','Intentional attacks and malware',52,'malware','DoS / Unauthorized browsing / Eavesdropping / Backdoor / Sniffing / Spoofing / Malware',`
Denial of service :: Exhaust or disrupt resources so legitimate users lose service. Many attacking sources make it a distributed DoS.
Unauthorized browsing :: Search or read information without permission.
Eavesdropping or wiretapping :: Observe communications without authorization. A separate tampering action can alter them.
Repeated trials :: Try possible credentials repeatedly. This can occur against a live service or an offline password verifier.
Backdoor or trap door :: An undocumented or unauthorized access path bypasses expected controls.
Trash collection :: Recover sensitive information from discarded media or documents.
Sniffing :: Capture and inspect network traffic. Authorization and purpose determine whether its use is legitimate.
Spoofing :: Impersonate a trusted source or identity.`,
'Name the attack by its mechanism. Distinguish interception, impersonation, unauthorized access, and service disruption.',{table:grid(`Malware | Distinguishing behavior
Virus | Replicates through a host file or other infected carrier
Worm | Replicates and spreads as a separate program, often across networks
Trojan horse | Appears legitimate or useful while performing hidden harmful actions
Logic bomb | Activates when a specified condition occurs
Time bomb | Activates at a specified time or date
Blended threat | Combines multiple malicious methods`),note:'A Trojan need not replicate. A logic bomb need not spread. Security software can detect or remove many worms and Trojans; no tool guarantees complete recovery.'});
add(6,'virus-social-simple','Virus types, social engineering, and attack costs',53,'social-attacks','File infector / Boot sector / MBR / Multipartite / Macro / Phishing / Rootkit / Ransomware',`
File infector :: Attaches infection to executable program files.
Boot-sector or MBR infection :: Targets startup-related disk records. The exact target depends on the boot scheme.
Multipartite virus :: Infects more than one kind of target, such as files and boot records.
Macro virus :: Uses application macro mechanisms in documents or templates.
Social engineering :: Manipulates people into revealing information or taking actions that defeat controls.
Phishing family :: Phishing uses deceptive messages or sites. Spear-phishing targets selected people. Smishing uses SMS. Vishing uses voice communication.
Rootkit :: Hides or maintains unauthorized privileged access.
Ransomware :: Blocks access, encrypts data, or uses stolen data as part of an extortion attempt.`,
'Malware categories describe behavior or infection targets. Social engineering targets people and their decisions.',{note:'The PDF’s password-time table mixes average and full-space search times. The corrected calculation appears in the password section below.'});
add(6,'defenses-simple','Layered protection and authentication',54,'defense-auth','Antivirus / Firewall / Authentication / Authorization / Kerberos / Encryption / Factors',`
Layered protection :: Combine controls because one failed control must not expose every resource.
Security software :: Detection, blocking, removal, isolation, and restoration have different purposes. Malware removal does not prove damaged data is restored.
Firewall :: Permit or reject traffic using rules. Filtering, proxying, and address translation are related but separate mechanisms.
Authentication :: Verify the claimed identity or control of an authenticator.
Authorization :: Decide which actions the authenticated identity may perform.
Kerberos :: A trusted service issues tickets that let clients authenticate to services. Ticket validation is part of the protocol.
Encryption :: Protect data using cryptographic keys. Symmetric encryption uses a shared secret; public-key encryption uses a key pair.
Authentication factors :: A password is something known. A card or security key is something possessed. Biometrics relate to physical characteristics.`,
'Authentication establishes identity. Authorization assigns permitted actions. Encryption protects data. Firewalls and monitoring enforce additional controls.',{note:'A firewall does not automatically hide addresses or inspect every threat. A ticket does not imply permission for every action. Encryption is one control, not a complete security system.'});
add(6,'passwords-simple','Password storage, guessing, and salting',55,'passwords','Password hash / Salt / Cost factor / Dictionary attack / Search space / Average time / Full search',`
Historical course wording :: The slides discuss eight-character passwords, composition rules, and frequent changes. Keep these labels separate from current guidance.
Password storage :: A password verifier normally stores a salted password hash, not a reversibly encrypted copy of the password.
Salt :: A per-password random value changes the hash calculation. Equal passwords need not have equal stored hashes.
Cost factor :: A password-hashing work factor increases the cost of checking each guess.
Dictionary attack :: Try likely words or candidate passwords. An offline attack uses a stolen verifier; an online attack queries the service.
Salt limitation :: Salting defeats shared precomputed lookup work. It does not stop an attacker from trying guesses against each salted verifier.
Modeled search space :: An alphabet of A symbols across exactly L independent positions gives A to the power L possibilities when repetition is allowed.
Current NIST distinction :: Current guidance rejects routine periodic password changes and mandatory composition rules. It requires screening new passwords against common or compromised choices.`,
'Use the stated search model for calculations. Distinguish string count, guess rate, average discovery time, and full enumeration.',{math:['passwords'],work:['passwords'],reference:{label:'Current password guidance: NIST SP 800-63B-4',url:'https://pages.nist.gov/800-63-4/sp800-63b.html#passwordver'},note:'Predictable keyboard patterns are not a reliable strength method. The course’s fixed guessing rates are hypothetical exercise inputs, not measured current attack speeds.'});
const modules=[
 {id:1,title:'Introduction to operating systems',summary:'The OS coordinates hardware and applications. Services, interrupts, privilege modes, architectures, and computing environments explain how that coordination works.'},
 {id:2,title:'Process management',summary:'A process adds active execution to a program. States and queues show its progress. Scheduling rules determine CPU order and timing.'},
 {id:3,title:'Memory management',summary:'Binding and translation connect logical addresses to physical locations. Allocation rules determine placement. Fragmentation measures unused or unusable capacity.'},
 {id:4,title:'Virtual memory',summary:'Demand paging loads needed pages. Replacement chooses a victim when frames are full. Trace every reference to compare fault counts.'},
 {id:5,title:'Mass storage management',summary:'Disk geometry explains access costs. File allocation locates data blocks. Free-space structures record reusable storage. Scheduling controls head movement.'},
 {id:6,title:'Protection and security',summary:'Protection controls resource access. Security addresses threats. Survivability combines resistance, recognition, recovery, and adaptation.'}
];
module.exports={topics,modules};
