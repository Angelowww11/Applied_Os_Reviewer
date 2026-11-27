/* Added explanations are separate from the unchanged course lesson source. */
module.exports={
 terms:{
  1:[['Operating system','The resource manager and controlled service provider between applications and hardware.'],['Kernel','The central OS component that manages resources during operation.'],['Bootloader','Startup code that helps load the operating system.'],['System call','A program’s controlled request for an OS service.'],['Interrupt','An event that transfers control to the appropriate handling code.'],['Context','The execution state needed to resume work correctly.'],['User mode','A restricted execution mode for ordinary application operations.'],['Kernel mode','A mode that permits the relevant privileged work.'],['Concurrency','Overlapping progress, which can occur by interleaving on one CPU.'],['Parallelism','Simultaneous execution on suitable hardware.'],['Virtualization','Separate guest environments sharing underlying hardware.'],['Cloud service','A network-delivered service whose provided layer determines the service category.']],
  2:[['Program','Stored instructions, rather than one particular running instance.'],['Process','An executing instance with its own context and resources.'],['PCB','The OS record containing process-management information.'],['Ready','Eligible for CPU service, but not necessarily running now.'],['Waiting / blocked','Unable to continue until an awaited event occurs.'],['Arrival time (AT)','The time at which the process enters the modeled scheduling problem.'],['Burst time (BT)','The required CPU execution in the one-burst exercise.'],['Completion time (CT)','The final time at which that CPU burst completes.'],['Turnaround time (TAT)','The elapsed interval from arrival to completion.'],['Waiting time (WT)','Ready-queue waiting; in the no-I/O model, turnaround minus CPU burst.'],['Response time (RT)','The delay between arrival and first CPU service.'],['Preemption','Interruption of a running process’s CPU allocation under the selection rule.']],
  3:[['Logical address','The address presented by the process before the relevant translation.'],['Physical address','The actual memory location after a permitted translation.'],['Base','The starting physical location of the selected region.'],['Limit','The permitted length; valid offsets are smaller than the limit.'],['Internal fragmentation','Unused space inside an allocated region or final fixed-size block.'],['External fragmentation','Separated free holes that cannot satisfy a needed contiguous region.'],['Coalescing','Merging adjacent free holes without moving intervening live jobs.'],['Compaction','Moving relocatable live allocations to combine free space.'],['Page','A fixed-size logical address-space block.'],['Frame','A physical memory block of the page size.'],['Offset','The position within the selected page or segment.'],['Segment','A logical variable-length region with its own base and limit.']],
  4:[['Virtual memory','An address-space abstraction with separately managed physical residency.'],['Resident page','A page currently held in physical memory.'],['Demand paging','Fetching a legal nonresident page when access needs it.'],['Page fault','An access event that needs the missing page; initial empty-frame loads count too.'],['Hit','A reference whose requested page is already resident.'],['Dirty page','A modified page whose backing copy can need write-back before reuse.'],['FIFO','Evict according to earliest load order; a hit does not reset that age.'],['LRU','Evict the resident with the oldest most recent use.'],['Optimal','Evict the resident whose next use lies farthest in the future.'],['Temporal locality','Reuse of the same locations close together in time.'],['Spatial locality','Use of nearby locations close together in time.'],['Thrashing','Excessive paging work that displaces useful progress.']],
  5:[['Track','A circular recording path in the movable-head disk model.'],['Sector','A portion of a track containing a unit of stored data.'],['Cylinder','Corresponding tracks at the same radial position across surfaces.'],['Seek','The head movement needed to reach a track.'],['Rotational latency','Waiting for the requested sector to rotate into position.'],['Transfer time','The time used to move the requested data at the stated rate.'],['Bitmap','One free/used bit per block in the stated free-space model.'],['Contiguous allocation','A file occupies a consecutive region of blocks.'],['Linked allocation','The file’s blocks form a chain; pointer placement affects payload.'],['Indexed allocation','An index stores pointers to the file’s data blocks.'],['SCAN / LOOK','Directional sweeps that differ in the point of reversal.'],['C-SCAN / C-LOOK','Circular service order that differs in the wrap endpoints.']],
  6:[['Resistance','Reduce successful attacks or damage before the event succeeds.'],['Recognition','Detect an event or its damage.'],['Recovery','Restore essential service and information after disruption.'],['Adaptation','Improve the system using lessons from events.'],['Authentication','Establish the required identity-related evidence.'],['Authorization','Decide whether the subject may perform the action on the resource.'],['Confidentiality','Keep information from unauthorized disclosure.'],['Availability','Keep the required service accessible when needed.'],['Spoofing','Present a false identity claim.'],['Phishing','Use deception to obtain information or induce an unsafe action.'],['Password salt','Per-account input that helps prevent reusable precomputed comparisons.'],['Authentication factor','A category of evidence: knowledge, possession, or inherence.']]
 },
 approach:{
  1:['Identify the action or event in the situation.','Name the resource, service, or privilege boundary involved.','Separate concurrency from simultaneous execution.','Match the system category to the workload’s actual needs.'],
  2:['Write the arrival, burst, and priority values with units.','List only processes that are ready at the current time.','Apply the policy, preemption rule, and stated tie convention.','Draw the timeline, including any idle intervals.','Record first start and final completion for each process.','Derive each metric, then calculate the average.'],
  3:['Identify fixed partitions, variable holes, paging, or segmentation first.','Write capacities and addresses in one consistent unit.','Check bounds before accepting an address.','Update allocation state after every event or admitted job.','Separate useful data, occupied capacity, interior waste, and free holes.','Round up only when allocating whole blocks or pages.'],
  4:['Start with the stated frame count and initial contents.','Classify every reference exactly once as hit or fault.','Fill an empty frame before selecting an eviction victim.','Update only the policy’s correct metadata.','Explain each victim with load order, past use, or future use.','Check that hits plus faults equals the number of references.'],
  5:['Record the head position, queue, disk bounds, and initial direction.','Identify which algorithm determines each next request.','State endpoint, wrap-cost, and stopping conventions.','Add absolute distances for every traveled leg.','Keep tracks, milliseconds, bytes, and rates separate.','Check metadata location before calculating file payload.'],
  6:['Identify the observed action before assigning an attack label.','Separate identity, permission, confidentiality, and availability.','Distinguish the message’s claimed identity, channel, and requested action.','Match a defense to the mechanism or recovery need it addresses.','State the assumptions before converting a password space into a time.']
 },
 math:{
  'cpu-metrics':[
   [String.raw`\begin{aligned}CT&=AT+TAT\\TAT&=CT-AT\end{aligned}`,'Turnaround starts at arrival and ends at final completion.'],
   [String.raw`\begin{aligned}TAT&=WT+BT\\WT&=TAT-BT\end{aligned}`,'This rearrangement uses the one-burst, no-I/O model. CPU waiting and execution account for its turnaround.'],
   [String.raw`RT=S_{\mathrm{first}}-AT`,'Response ends at first service, even when later preemptions cause more waiting.'],
   [String.raw`\overline{WT}=\frac{\sum_{i=1}^{n}WT_i}{n}`,'Calculate each process’s waiting time before taking the arithmetic mean.'],
   [String.raw`U=\frac{\text{busy CPU time}}{\text{stated elapsed time}}\times100\%`,'Define whether the observation starts at zero or at first arrival. This site’s lab includes initial idle time.']],
  'round-robin':[[String.raw`\text{slice}=\min(q,BT_{\mathrm{remaining}})`,'A process cannot run beyond its remaining work. An unfinished process rejoins the queue according to the stated boundary rule.']],
  'relocation':[[String.raw`\begin{aligned}0&\le d<L\\PA&=B+d\end{aligned}`,'B is the base, L is the length, and d is the offset. Offset L is outside the region.']],
  'fragmentation':[[String.raw`I=\sum_{\mathrm{occupied}}(\text{partition capacity}-\text{job size})`,'Count only unused interiors of occupied fixed partitions. Empty partitions remain free capacity.']],
  'paging-address':[
   [String.raw`\begin{aligned}LA&=pP+d\\0&\le d<P\end{aligned}`,'Euclidean division separates the logical address LA into page number p and within-page offset d. P is the page size.'],
   [String.raw`\begin{aligned}p&=\left\lfloor\frac{LA}{P}\right\rfloor\\d&=LA\bmod P\end{aligned}`,'The integer quotient selects the page-table entry. The remainder stays within the page.'],
   [String.raw`\begin{aligned}f&=\text{pageTable}[p]\\PA&=fP+d\end{aligned}`,'Look up the physical frame before recombining. Do not multiply the logical page number as if it were the frame.']],
  'address-bits':[[String.raw`b_{\mathrm{offset}}=\log_2 P`,'For byte addressing and P a power of two, the offset field selects one of P byte positions.']],
  'paging-waste':[
   [String.raw`N=\left\lceil\frac{S}{P}\right\rceil`,'S process bytes need a whole number N of P-byte pages. A partial page still needs one frame.'],
   [String.raw`I=NP-S`,'Allocated capacity minus useful process bytes gives the unused tail capacity.']],
  'segmentation':[[String.raw`\begin{aligned}0&\le d<L_s\\PA&=B_s+d\end{aligned}`,'Select the segment first. Its own base and limit apply; another segment’s size cannot validate this offset.']],
  'page-fault-cost':[[String.raw`EAT=t+p\Delta`,'Supplemental average-cost model: t is normal access, p is fault probability, and Δ is EXTRA fault cost. Convert all times to one unit.']],
  'belady':[[String.raw`\begin{aligned}H+F&=N\\r_{\mathrm{fault}}&=\frac{F}{N}\\r_{\mathrm{hit}}&=\frac{H}{N}\end{aligned}`,'H hits plus F faults accounts for all N references. Multiply a ratio by 100 to report a percentage.']],
  'disk-geometry':[
   [String.raw`\begin{aligned}T_{\mathrm{rev}}&=\frac{60\,000}{RPM}\ \mathrm{ms}\\ T_{\mathrm{rot,mean}}&=\frac{30\,000}{RPM}\ \mathrm{ms}\end{aligned}`,'One minute is 60,000 ms. A uniform random rotational position gives a mean wait of half a revolution.'],
   [String.raw`T_{\mathrm{access}}=T_{\mathrm{seek}}+T_{\mathrm{rotation}}+T_{\mathrm{transfer}}`,'This simplified HDD model separates the three delays. A track-distance total alone is not a complete access time.']],
  'free-space':[[String.raw`B_{\mathrm{bitmap}}=\left\lceil\frac{N_{\mathrm{blocks}}}{8}\right\rceil`,'Each block needs one bit. Eight bits form one byte, and a partial byte still needs storage.']],
  'file-overhead':[
   [String.raw`N_{\mathrm{contiguous}}=\left\lceil\frac{S}{B}\right\rceil`,'The contiguous model allocates whole B-byte data blocks for S useful bytes.'],
   [String.raw`N_{\mathrm{linked}}=\left\lceil\frac{S}{B-b_{\mathrm{pointer}}}\right\rceil`,'Use this only when the next pointer is stored inside each block. A FAT model places that metadata elsewhere.'],
   [String.raw`\begin{aligned}E&=\left\lfloor\frac{B}{b_{\mathrm{pointer}}}\right\rfloor\\C_{\mathrm{index}}&=EB\end{aligned}`,'One separate index block holds E pointers. Each addresses one B-byte data block; the single-level capacity is finite.']],
  'disk-fcfs':[[String.raw`THM=\sum_{i=1}^{n}\left|x_i-x_{i-1}\right|`,'Include all traveled legs required by the convention, including endpoints or circular repositions. A leg need not complete a request.']],
  'passwords':[
   [String.raw`N=A^L`,'A choices in each of exactly L independent positions, with repetition permitted, gives this hypothetical string count.'],
   [String.raw`T_{\mathrm{worst}}=\frac{N}{R}`,'At a stated constant R distinct guesses per second, full enumeration takes N/R seconds.'],
   [String.raw`T_{\mathrm{mean}}=\frac{N+1}{2R}`,'This mean assumes a uniformly distributed target, a fixed nonrepeating order, and each attempt taking 1/R seconds. It does not predict human password choices.']]
 },
 code:{
  'srtf':`# Algorithm illustration, not code to memorize.
ready = [p for p in jobs if p.arrival <= time and p.remaining > 0]
if not ready:
    time = next_arrival
else:
    chosen = shortest_remaining(ready, stated_tie_rule)
    run_until_completion_or_next_arrival(chosen)`,
  'paging-address':`# Validate the logical range before the lookup.
if logical < 0 or logical >= process_size:
    reject_address()
else:
    page = logical // page_size
    offset = logical % page_size
    frame = page_table[page]
    physical = frame * page_size + offset`,
  'lru-pages':`# Initially, frames is empty.
for page in references:
    if page not in frames:
        faults += 1
        if frames_are_full():
            evict_least_recently_used()
        load(page)
    record_recent_use(page)  # This also runs on a hit.`,
  'disk-sstf':`# All pending requests are available in this model.
while pending:
    request = nearest_to(head, pending, stated_tie_rule)
    movement += abs(request - head)
    head = request
    pending.remove(request)`
 },
 figures:{'os-purpose':[1,7,'The source’s hardware, application, and user responsibilities.'],'process-states':[2,10,'The five process states in the original course.'],'paging-address':[3,48,'The page-table mechanism. Use the mapping given in each separate numerical example.'],'page-fault-cost':[4,12,'The source diagram traces fault handling and restarting the instruction.'],'disk-geometry':[5,6,'The magnetic-disk geometry behind the simplified head-movement model.'],'survivability':[6,8,'The source compares protection needs under different connectivity arrangements.']},
 situations:{1:['os-purpose','interrupts','os-types'],2:['process-states','sjf','round-robin'],3:['relocation','dynamic-memory','paging-address'],4:['page-fault-cost','lru-pages','belady'],5:['disk-look','file-allocation','disk-geometry'],6:['survivability','defense-auth','social-attacks']},
 calculations:{2:['srtf','round-robin','priority-p'],3:['paging-address','segmentation','fragmentation'],4:['fifo-pages','lru-pages','optimal-pages'],5:['disk-scan','file-overhead','disk-geometry']}
};
